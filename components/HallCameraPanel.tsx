"use client";

import { ChangeEvent, useCallback, useEffect, useRef, useState } from "react";
import { Camera, CheckCircle2, ImagePlus, Radio, Smile, ShieldCheck, UserRound } from "lucide-react";
import { staffPhotoUrl, staffRequest } from "@/lib/api";

type CameraDevice = {
  id: number; name: string; source_type: "webcam" | "mjpeg"; stream_url?: string | null; is_active: boolean;
};
type WatchChild = {
  child_id: number; visit_id: number; name: string; parent_name: string; parent_phone: string;
  photo_url?: string | null; photo_consent: boolean; share_moments_consent: boolean;
  checked_in_at: string; last_moment_at?: string | null;
};
type Moment = {
  id: number; child_id: number; child_name: string; photo_url: string; smile_score: number;
  match_method: string; parent_notified: boolean; parent_name: string; message: string; created_at: string;
};
type Activity = { id: number; kind: string; title: string; detail?: string | null; photo_url?: string | null; created_at: string };
type FaceApiModule = typeof import("@vladmandic/face-api") & {
  tf: { setBackend: (backend: string) => Promise<boolean>; ready: () => Promise<void> };
};
type KnownFace = { childId: number; descriptor: Float32Array };

const SMILE_THRESHOLD = 0.78;
const SMILE_HOLD_FRAMES = 3;
const MATCH_DISTANCE = 0.55;
const COOLDOWN_MS = 180_000;
const DETECT_EVERY_MS = 380;

function cooldownActive(lastMomentAt?: string | null) {
  if (!lastMomentAt) return false;
  const at = new Date(lastMomentAt).getTime();
  return Number.isFinite(at) && Date.now() - at < COOLDOWN_MS;
}

export default function HallCameraPanel({ onToast, onError }: { onToast: (message: string) => void; onError: (message: string) => void }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const overlayRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const faceapiRef = useRef<FaceApiModule | null>(null);
  const knownFacesRef = useRef<KnownFace[]>([]);
  const smileHoldRef = useRef<Record<string, number>>({});
  const uploadingRef = useRef(false);
  const watchlistRef = useRef<WatchChild[]>([]);
  const selectedCameraRef = useRef<CameraDevice | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const [cameras, setCameras] = useState<CameraDevice[]>([]);
  const [selectedCameraId, setSelectedCameraId] = useState<number | null>(null);
  const [watchlist, setWatchlist] = useState<WatchChild[]>([]);
  const [moments, setMoments] = useState<Moment[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [selectedChildId, setSelectedChildId] = useState<number | null>(null);
  const [devices, setDevices] = useState<MediaDeviceInfo[]>([]);
  const [deviceId, setDeviceId] = useState("");
  const [live, setLive] = useState(false);
  const [modelsReady, setModelsReady] = useState(false);
  const [status, setStatus] = useState("دوربین سالن آماده اتصال است.");
  const [cameraError, setCameraError] = useState("");
  const [pendingMatch, setPendingMatch] = useState<{ smileScore: number } | null>(null);
  const [cameraName, setCameraName] = useState("");
  const [cameraType, setCameraType] = useState<"webcam" | "mjpeg">("webcam");
  const [streamUrl, setStreamUrl] = useState("");
  const [savingCamera, setSavingCamera] = useState(false);

  const selectedCamera = cameras.find(item => item.id === selectedCameraId) || cameras[0] || null;
  selectedCameraRef.current = selectedCamera;
  watchlistRef.current = watchlist;

  const refreshData = useCallback(async () => {
    const [cameraRows, children, recent] = await Promise.all([
      staffRequest<CameraDevice[]>("/admin/staff/cameras"),
      staffRequest<WatchChild[]>("/admin/staff/moments/watchlist"),
      staffRequest<Moment[]>("/admin/staff/moments/recent?limit=20"),
    ]);
    setCameras(cameraRows);
    setWatchlist(children);
    setMoments(recent);
    setSelectedCameraId(current => current ?? cameraRows.find(row => row.is_active)?.id ?? cameraRows[0]?.id ?? null);
    setSelectedChildId(current => current && children.some(child => child.child_id === current) ? current : (children[0]?.child_id ?? null));
  }, []);

  useEffect(() => {
    refreshData().catch(error => onError(error instanceof Error ? error.message : "بارگذاری دوربین سالن انجام نشد."));
    const timer = window.setInterval(() => {
      refreshData().catch(() => undefined);
    }, 15000);
    return () => window.clearInterval(timer);
  }, [refreshData, onError]);

  useEffect(() => {
    if (!selectedChildId) { setActivities([]); return; }
    staffRequest<Activity[]>(`/admin/staff/children/${selectedChildId}/activities?limit=20`)
      .then(setActivities)
      .catch(() => setActivities([]));
  }, [selectedChildId, moments]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const loadBrowserFaceApi = new Function("return import('/vendor/face-api.esm.js')") as () => Promise<FaceApiModule>;
        const faceapi = await loadBrowserFaceApi();
        try {
          await faceapi.tf.setBackend("webgl");
        } catch {
          await faceapi.tf.setBackend("cpu");
        }
        await faceapi.tf.ready();
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri("/models"),
          faceapi.nets.faceLandmark68Net.loadFromUri("/models"),
          faceapi.nets.faceRecognitionNet.loadFromUri("/models"),
          faceapi.nets.faceExpressionNet.loadFromUri("/models"),
        ]);
        if (!cancelled) {
          faceapiRef.current = faceapi;
          setModelsReady(true);
          setStatus("مدل تشخیص چهره و لبخند آماده است.");
        }
      } catch (error) {
        if (!cancelled) {
          setModelsReady(false);
          const reason = error instanceof Error ? error.message : "خطای مدل";
          setStatus(`تشخیص خودکار لبخند بارگذاری نشد. می‌توانی عکس را دستی ثبت کنی. ${reason}`);
        }
      }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    const urls: string[] = [];
    (async () => {
      const faceapi = faceapiRef.current;
      if (!faceapi || !modelsReady) {
        knownFacesRef.current = [];
        return;
      }
      const known: KnownFace[] = [];
      for (const child of watchlist) {
        if (!child.photo_url) continue;
        const url = await staffPhotoUrl(child.photo_url);
        if (!url) continue;
        urls.push(url);
        try {
          const image = await faceapi.fetchImage(url);
          const detection = await faceapi
            .detectSingleFace(image, new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.4 }))
            .withFaceLandmarks()
            .withFaceDescriptor();
          if (detection?.descriptor) known.push({ childId: child.child_id, descriptor: detection.descriptor });
        } catch {
          // Enrollment photo may not contain a usable face; matching falls back to staff or single-child rules.
        }
      }
      if (!cancelled) knownFacesRef.current = known;
    })();
    return () => {
      cancelled = true;
      urls.forEach(url => URL.revokeObjectURL(url));
    };
  }, [watchlist, modelsReady]);

  const stopLive = useCallback(() => {
    streamRef.current?.getTracks().forEach(track => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    setLive(false);
  }, []);

  useEffect(() => () => stopLive(), [stopLive]);

  const startLive = async () => {
    setCameraError("");
    const camera = selectedCameraRef.current;
    if (!camera) { setCameraError("ابتدا یک دوربین سالن انتخاب کن."); return; }
    stopLive();
    if (camera.source_type === "mjpeg") {
      if (!camera.stream_url) { setCameraError("آدرس پخش این دوربین ثبت نشده است."); return; }
      setLive(true);
      setStatus(`در حال دریافت تصویر ${camera.name}…`);
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError("این مرورگر به دوربین دسترسی ندارد.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: deviceId ? { deviceId: { exact: deviceId }, width: { ideal: 1280 }, height: { ideal: 720 } } : { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      const listed = await navigator.mediaDevices.enumerateDevices();
      setDevices(listed.filter(item => item.kind === "videoinput"));
      setLive(true);
      setStatus("دوربین سالن وصل شد. سیستم در حال دنبال‌کردن چهره کودکان است.");
    } catch {
      setCameraError("دوربین در دسترس نیست یا اجازه دسترسی داده نشده است.");
    }
  };

  const captureBlob = async (): Promise<Blob | null> => {
    const canvas = document.createElement("canvas");
    const video = videoRef.current;
    const image = imageRef.current;
    if (selectedCameraRef.current?.source_type === "mjpeg") {
      if (!image || !image.naturalWidth) return null;
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      if (!context) return null;
      try {
        context.drawImage(image, 0, 0);
      } catch {
        setCameraError("خواندن تصویر دوربین شبکه به‌خاطر محدودیت مرورگر ممکن نشد. از دوربین همین دستگاه یا ثبت دستی استفاده کن.");
        return null;
      }
    } else {
      if (!video || !video.videoWidth) return null;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext("2d");
      if (!context) return null;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
    }
    return await new Promise(resolve => canvas.toBlob(resolve, "image/jpeg", 0.88));
  };

  const uploadMoment = useCallback(async (child: WatchChild, blob: Blob, smileScore: number, matchMethod: string) => {
    if (uploadingRef.current) return;
    if (!child.share_moments_consent) {
      onError(`برای ثبت لبخند ${child.name} ابتدا رضایت والد را تأیید کن.`);
      return;
    }
    if (cooldownActive(child.last_moment_at)) {
      setStatus(`برای ${child.name} به‌تازگی عکس ثبت شده؛ کمی صبر کن.`);
      return;
    }
    uploadingRef.current = true;
    try {
      const form = new FormData();
      form.set("child_id", String(child.child_id));
      form.set("visit_id", String(child.visit_id));
      if (selectedCameraRef.current) form.set("camera_id", String(selectedCameraRef.current.id));
      form.set("smile_score", String(Math.round(smileScore)));
      form.set("match_method", matchMethod);
      form.set("photo", new File([blob], `smile-${child.child_id}-${Date.now()}.jpg`, { type: "image/jpeg" }));
      const saved = await staffRequest<Moment>("/admin/staff/moments", { method: "POST", body: form });
      onToast(`لبخند ${saved.child_name} ثبت شد و پیام «کوچولوی شما خوشحاله» برای والد در صف قرار گرفت.`);
      setPendingMatch(null);
      setStatus(`لحظه شادی ${saved.child_name} در پرونده ثبت شد.`);
      await refreshData();
    } catch (error) {
      onError(error instanceof Error ? error.message : "ثبت لحظه شادی انجام نشد.");
    } finally {
      uploadingRef.current = false;
    }
  }, [onError, onToast, refreshData]);

  const resolveChild = (descriptor: Float32Array | undefined, playing: WatchChild[]) => {
    const faceapi = faceapiRef.current;
    if (descriptor && faceapi && knownFacesRef.current.length) {
      let best: { childId: number; distance: number } | null = null;
      for (const known of knownFacesRef.current) {
        const distance = faceapi.euclideanDistance(descriptor, known.descriptor);
        if (!best || distance < best.distance) best = { childId: known.childId, distance };
      }
      if (best && best.distance <= MATCH_DISTANCE) {
        const matched = playing.find(child => child.child_id === best!.childId);
        if (matched) return { child: matched, method: "face" };
      }
    }
    if (playing.length === 1) return { child: playing[0], method: "single_child" };
    return null;
  };

  useEffect(() => {
    if (!live) return;
    let stopped = false;
    const timer = window.setInterval(async () => {
      if (stopped || uploadingRef.current) return;
      const faceapi = faceapiRef.current;
      const overlay = overlayRef.current;
      const source = selectedCameraRef.current?.source_type === "mjpeg" ? imageRef.current : videoRef.current;
      if (!faceapi || !modelsReady || !source || !overlay) return;
      const width = source instanceof HTMLVideoElement ? source.videoWidth : source.naturalWidth;
      const height = source instanceof HTMLVideoElement ? source.videoHeight : source.naturalHeight;
      if (!width || !height) return;
      overlay.width = width;
      overlay.height = height;
      const context = overlay.getContext("2d");
      if (!context) return;
      context.clearRect(0, 0, width, height);
      try {
        const detections = await faceapi
          .detectAllFaces(source, new faceapi.TinyFaceDetectorOptions({ inputSize: 320, scoreThreshold: 0.45 }))
          .withFaceLandmarks()
          .withFaceExpressions()
          .withFaceDescriptors();
        const playing = watchlistRef.current;
        for (const detection of detections) {
          const box = detection.detection.box;
          const happy = detection.expressions.happy || 0;
          context.strokeStyle = happy >= SMILE_THRESHOLD ? "#0f8f72" : "#d4533e";
          context.lineWidth = 3;
          context.strokeRect(box.x, box.y, box.width, box.height);
          context.fillStyle = happy >= SMILE_THRESHOLD ? "#0f8f72" : "#9a3412";
          context.font = "16px Vazirmatn, sans-serif";
          context.fillText(happy >= SMILE_THRESHOLD ? "لبخند" : "چهره", box.x, Math.max(18, box.y - 8));
          const key = `${Math.round(box.x / 40)}:${Math.round(box.y / 40)}`;
          if (happy >= SMILE_THRESHOLD) {
            smileHoldRef.current[key] = (smileHoldRef.current[key] || 0) + 1;
          } else {
            smileHoldRef.current[key] = 0;
          }
          if ((smileHoldRef.current[key] || 0) < SMILE_HOLD_FRAMES) continue;
          smileHoldRef.current[key] = 0;
          const match = resolveChild(detection.descriptor, playing);
          const blob = await captureBlob();
          if (!blob) continue;
          if (match) {
            await uploadMoment(match.child, blob, happy * 100, match.method);
          } else if (playing.length > 1) {
            setPendingMatch({ smileScore: Math.round(happy * 100) });
            setStatus("لبخند دیده شد. کودک را از فهرست سالن انتخاب کن تا عکس ثبت شود.");
          }
        }
        if (!detections.length) setStatus("در حال پایش سالن؛ هنوز چهره‌ای دیده نشده است.");
        else setStatus(`${detections.length.toLocaleString("fa-IR")} چهره در تصویر سالن دنبال می‌شود.`);
      } catch {
        // Keep the live preview running even if one detection frame fails.
      }
    }, DETECT_EVERY_MS);
    return () => {
      stopped = true;
      window.clearInterval(timer);
    };
  }, [live, modelsReady, uploadMoment]);

  const grantConsent = async (child: WatchChild) => {
    try {
      await staffRequest(`/admin/staff/children/${child.child_id}/moments-consent`, {
        method: "POST", body: JSON.stringify({ granted: true }),
      });
      onToast(`رضایت ارسال عکس شادی برای ${child.name} ثبت شد.`);
      await refreshData();
    } catch (error) {
      onError(error instanceof Error ? error.message : "ثبت رضایت انجام نشد.");
    }
  };

  const manualCapture = async (file?: File | null) => {
    const child = watchlist.find(item => item.child_id === selectedChildId);
    if (!child) { onError("اول کودک در حال بازی را انتخاب کن."); return; }
    const blob = file || await captureBlob();
    if (!blob) { onError("تصویر دوربین هنوز آماده نیست."); return; }
    await uploadMoment(child, blob, pendingMatch?.smileScore || 90, pendingMatch ? "staff" : "manual");
  };

  const addCamera = async () => {
    if (cameraName.trim().length < 2) { onError("نام دوربین را وارد کن."); return; }
    setSavingCamera(true);
    try {
      const created = await staffRequest<CameraDevice>("/admin/staff/cameras", {
        method: "POST",
        body: JSON.stringify({ name: cameraName.trim(), source_type: cameraType, stream_url: cameraType === "mjpeg" ? streamUrl.trim() : null }),
      });
      setCameraName(""); setStreamUrl("");
      setSelectedCameraId(created.id);
      onToast("دوربین سالن اضافه شد.");
      await refreshData();
    } catch (error) {
      onError(error instanceof Error ? error.message : "ثبت دوربین انجام نشد.");
    } finally {
      setSavingCamera(false);
    }
  };

  return <div className="hall-camera-layout">
    <section className="panel hall-live-panel">
      <div className="panel-title"><div className="title-icon mint-icon"><Camera/></div><div><h3>دوربین سالن و تشخیص لبخند</h3><p>وقتی کودک لبخند بزند، عکس در پرونده‌اش ثبت می‌شود و پیام «کوچولوی شما خوشحاله» برای والد می‌رود.</p></div></div>
      <div className="hall-toolbar">
        <label className="field-wrap"><span>دوربین فعال</span>
          <select value={selectedCamera?.id || ""} onChange={e => { stopLive(); setSelectedCameraId(Number(e.target.value) || null); }}>
            {cameras.filter(camera => camera.is_active).map(camera => <option key={camera.id} value={camera.id}>{camera.name} · {camera.source_type === "mjpeg" ? "شبکه" : "همین دستگاه"}</option>)}
          </select>
        </label>
        {selectedCamera?.source_type !== "mjpeg" && <label className="field-wrap"><span>انتخاب وب‌کم</span>
          <select value={deviceId} onChange={e => setDeviceId(e.target.value)}>
            <option value="">دوربین پیش‌فرض</option>
            {devices.map(device => <option key={device.deviceId} value={device.deviceId}>{device.label || "دوربین"}</option>)}
          </select>
        </label>}
        <div className="hall-toolbar-actions">
          {!live ? <button className="primary-button" onClick={startLive}><Radio size={17}/>اتصال به دوربین</button> : <button className="outline-button" onClick={stopLive}>قطع دوربین</button>}
          <button className="outline-button" onClick={() => manualCapture()} disabled={!live}><Smile size={17}/>ثبت لبخند کودک انتخاب‌شده</button>
        </div>
      </div>
      <div className="hall-stage">
        {selectedCamera?.source_type === "mjpeg" && live ? (
          <img ref={imageRef} src={selectedCamera.stream_url || ""} alt="پخش زنده دوربین سالن" crossOrigin="anonymous" onError={() => setCameraError("پخش دوربین شبکه شروع نشد. آدرس MJPEG و دسترسی شبکه را بررسی کن.")}/>
        ) : (
          <video ref={videoRef} autoPlay playsInline muted/>
        )}
        <canvas ref={overlayRef} className="hall-overlay"/>
        {!live && <div className="hall-stage-placeholder"><Camera size={34}/><b>دوربین هنوز وصل نیست</b><span>وب‌کم صندوق یا دوربین تحت شبکه سالن را وصل کن.</span></div>}
      </div>
      <p className="hall-status">{status}</p>
      {cameraError && <p className="camera-error">{cameraError}</p>}
      {pendingMatch && <div className="alert alert-warning"><Smile size={18}/><span>لبخند تشخیص داده شد. کودک مربوط را انتخاب کن و ثبت را بزن.</span></div>}
      <div className="hall-manual-row">
        <button type="button" className="outline-button" onClick={() => fileRef.current?.click()}><ImagePlus size={17}/>ثبت عکس لبخند از فایل</button>
        <input ref={fileRef} className="visually-hidden" type="file" accept="image/jpeg,image/png,image/webp" onChange={(event: ChangeEvent<HTMLInputElement>) => {
          const file = event.target.files?.[0] || null;
          event.currentTarget.value = "";
          if (file) void manualCapture(file);
        }}/>
        <small>اگر تشخیص خودکار در لحظه ممکن نبود، صندوق‌دار می‌تواند همان لحظه شادی را دستی ثبت کند.</small>
      </div>
    </section>

    <section className="panel">
      <div className="panel-title"><div className="title-icon purple-icon"><UserRound/></div><div><h3>کودکان در حال بازی</h3><p>فقط کودکان پذیرش‌شده ردیابی می‌شوند. ارسال عکس برای والد نیازمند رضایت است.</p></div></div>
      {watchlist.length === 0 ? <p className="muted-hint">الان کودکی در سالن نیست. بعد از پذیرش، نام کودک اینجا ظاهر می‌شود.</p> : <div className="hall-watchlist">{watchlist.map(child => <article key={child.child_id} className={`hall-child ${selectedChildId === child.child_id ? "selected" : ""}`}>
        <button type="button" className="hall-child-select" onClick={() => setSelectedChildId(child.child_id)}>
          <b>{child.name}</b>
          <span>{child.parent_name}</span>
          <small>{child.share_moments_consent ? "رضایت ارسال عکس ثبت شده" : "رضایت ارسال عکس ثبت نشده"}</small>
        </button>
        {!child.share_moments_consent && <button className="outline-button" onClick={() => grantConsent(child)}><ShieldCheck size={15}/>ثبت رضایت والد</button>}
      </article>)}</div>}
      {selectedChildId && <div className="hall-activity">
        <b>فعالیت‌های پرونده کودک</b>
        {activities.length ? activities.map(item => <div key={item.id} className="hall-activity-row"><span>{item.title}</span><small>{new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(item.created_at))}{item.detail ? ` · ${item.detail}` : ""}</small></div>) : <small>هنوز فعالیتی برای این پرونده ثبت نشده است.</small>}
      </div>}
    </section>

    <section className="panel">
      <div className="panel-title"><div className="title-icon orange-icon"><Smile/></div><div><h3>لحظه‌های شادی ثبت‌شده</h3><p>عکس‌ها خصوصی هستند و پیام والد با متن «کوچولوی شما خوشحاله» در صف ارسال قرار می‌گیرد.</p></div></div>
      {moments.length === 0 ? <p className="muted-hint">هنوز لبخندی ثبت نشده است.</p> : <div className="hall-moments">{moments.map(moment => <MomentCard key={moment.id} moment={moment}/>)}</div>}
    </section>

    <section className="panel">
      <div className="panel-title"><div className="title-icon purple-icon"><Camera/></div><div><h3>افزودن دوربین سالن</h3><p>وب‌کم همین صندوق یا آدرس پخش MJPEG دوربین خانه بازی را ثبت کن.</p></div></div>
      <div className="hall-camera-form">
        <label className="field-wrap"><span>نام دوربین</span><input value={cameraName} onChange={e => setCameraName(e.target.value)} placeholder="مثلاً دوربین سالن اصلی"/></label>
        <label className="field-wrap"><span>نوع اتصال</span><select value={cameraType} onChange={e => setCameraType(e.target.value as "webcam" | "mjpeg")}><option value="webcam">وب‌کم / دوربین همین دستگاه</option><option value="mjpeg">دوربین تحت شبکه MJPEG</option></select></label>
        {cameraType === "mjpeg" && <label className="field-wrap"><span>آدرس پخش</span><input dir="ltr" value={streamUrl} onChange={e => setStreamUrl(e.target.value)} placeholder="http://192.168.1.20/mjpeg"/></label>}
        <button className="primary-button" onClick={addCamera} disabled={savingCamera}>{savingCamera ? "در حال ثبت…" : "ثبت دوربین"}</button>
      </div>
    </section>
  </div>;
}

function MomentCard({ moment }: { moment: Moment }) {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    let cancelled = false;
    let objectUrl: string | null = null;
    staffPhotoUrl(moment.photo_url).then(url => {
      if (!url) return;
      if (cancelled) URL.revokeObjectURL(url);
      else { objectUrl = url; setSrc(url); }
    });
    return () => { cancelled = true; if (objectUrl) URL.revokeObjectURL(objectUrl); };
  }, [moment.photo_url]);
  return <article className="hall-moment-card">
    <div className="hall-moment-photo">{src ? <img src={src} alt={`لبخند ${moment.child_name}`}/> : <Smile size={22}/>}</div>
    <div><b>{moment.child_name}</b><span>{moment.message}</span><small>{new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(moment.created_at))} · امتیاز لبخند {moment.smile_score.toLocaleString("fa-IR")}</small>{moment.parent_notified && <em><CheckCircle2 size={13}/>پیام والد در صف ارسال است</em>}</div>
  </article>;
}
