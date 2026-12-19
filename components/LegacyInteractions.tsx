"use client";

import { useEffect } from "react";
import {
  createBookingRequest,
  createContactMessage,
  parseCount,
  toLatinDigits,
  getBirthdayPackages,
  getBookingAddons,
  getPublicServices,
  getUnavailableTimeSlots,
  CUSTOMER_TOKEN_KEY,
  getCustomerMe,
} from "@/lib/api";

 type Props = { page: string };

const drawerIds: Record<string, { open: string; close: string; drawer: string; backdrop: string }> = {
  "3": { open: "menu-open-btn", close: "menu-close-btn", drawer: "navigation-drawer", backdrop: "drawer-backdrop" },
  "4": { open: "menu-open-btn", close: "menu-close-btn", drawer: "nav-drawer", backdrop: "drawer-backdrop" },
  "5": { open: "menu-open-btn", close: "menu-close-btn", drawer: "navigation-drawer", backdrop: "drawer-backdrop" },
  "6": { open: "menu-open-btn", close: "menu-close-btn", drawer: "nav-drawer", backdrop: "drawer-backdrop" },
  "7": { open: "menu-open-btn", close: "menu-close-btn", drawer: "navigation-drawer", backdrop: "drawer-backdrop" },
  "8": { open: "menu-toggle", close: "drawer-close", drawer: "nav-drawer", backdrop: "drawer-backdrop" },
  "9": { open: "menu-toggle-btn", close: "drawer-close-btn", drawer: "navigation-drawer", backdrop: "drawer-overlay" },
  "10": { open: "menuBtn", close: "closeDrawerBtn", drawer: "navDrawer", backdrop: "drawerOverlay" },
};

const toFa = (value: number) => value.toLocaleString("fa-IR");

export default function LegacyInteractions({ page }: Props) {
  useEffect(() => {
    const ids = drawerIds[page];
    if (ids) {
      const open = document.getElementById(ids.open);
      const close = document.getElementById(ids.close);
      const drawer = document.getElementById(ids.drawer);
      const backdrop = document.getElementById(ids.backdrop);
      const openDrawer = () => {
        backdrop?.classList.remove("hidden", "opacity-0");
        drawer?.classList.remove("translate-x-full");
      };
      const closeDrawer = () => {
        drawer?.classList.add("translate-x-full");
        backdrop?.classList.add("opacity-0");
        window.setTimeout(() => backdrop?.classList.add("hidden"), 220);
      };
      open?.addEventListener("click", openDrawer);
      close?.addEventListener("click", closeDrawer);
      backdrop?.addEventListener("click", closeDrawer);
      drawer?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeDrawer));
    }

    // Public service headings and descriptions are loaded from the tenant's database.
    if (page === "5") {
      const sectionBySlug: Record<string, string> = {
        play: "#ball-pit",
        birthday: "#birthday-hall",
        cafe: "#parents-cafe",
      };
      getPublicServices().then((services) => {
        services.forEach((service) => {
          const selector = sectionBySlug[service.slug];
          if (!selector) return;
          const section = document.querySelector<HTMLElement>(selector);
          const heading = section?.querySelector<HTMLElement>("h2");
          const description = section?.querySelector<HTMLElement>("h2 + p");
          if (heading) heading.textContent = service.title;
          if (description) description.textContent = service.description;
        });
      }).catch((error) => console.error("Could not load public services", error));
    }

    // FAQ accordions
    document.querySelectorAll<HTMLElement>(".faq-trigger").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const content = trigger.nextElementSibling as HTMLElement | null;
        const icon = trigger.querySelector(".material-symbols-outlined");
        const opening = content?.classList.contains("hidden");
        document.querySelectorAll(".faq-content").forEach((item) => item.classList.add("hidden"));
        document.querySelectorAll(".faq-trigger .material-symbols-outlined").forEach((item) => item.classList.remove("rotate-180"));
        if (opening) { content?.classList.remove("hidden"); icon?.classList.add("rotate-180"); }
      });
    });

    // FAQ page: search, category filters and accordion rows
    if (page === "10") {
      const search = document.getElementById("faqSearch") as HTMLInputElement | null;
      const clear = document.getElementById("clearSearchBtn");
      const items = Array.from(document.querySelectorAll<HTMLElement>(".accordion-item"));
      const empty = document.getElementById("emptyState");
      let activeCategory = "all";
      const filter = () => {
        const query = (search?.value || "").trim().toLowerCase();
        clear?.classList.toggle("hidden", query.length === 0);
        let count = 0;
        items.forEach((item) => {
          const category = item.dataset.category || "";
          const visible = (activeCategory === "all" || category === activeCategory) && (!query || item.innerText.toLowerCase().includes(query));
          item.classList.toggle("hidden", !visible);
          if (visible) count++;
        });
        empty?.classList.toggle("hidden", count !== 0);
        empty?.classList.toggle("flex", count === 0);
      };
      search?.addEventListener("input", filter);
      clear?.addEventListener("click", () => { if (search) search.value = ""; filter(); search?.focus(); });
      document.querySelectorAll<HTMLElement>(".chip-btn").forEach((btn) => btn.addEventListener("click", () => {
        document.querySelectorAll(".chip-btn").forEach((chip) => chip.classList.remove("bg-primary-container", "text-on-primary-container"));
        btn.classList.add("bg-primary-container", "text-on-primary-container");
        activeCategory = btn.dataset.category || "all";
        filter();
      }));
      document.querySelectorAll<HTMLElement>(".accordion-trigger").forEach((trigger) => trigger.addEventListener("click", () => {
        trigger.closest(".accordion-item")?.classList.toggle("open");
      }));
    }

    // Gallery category filters and image lightbox
    if (page === "6") {
      const cards = Array.from(document.querySelectorAll<HTMLElement>(".gallery-card"));
      const modal = document.getElementById("lightbox-modal");
      const close = document.getElementById("lightbox-close");
      const image = document.getElementById("lightbox-img") as HTMLImageElement | null;
      const title = document.getElementById("lightbox-title");
      const badge = document.getElementById("lightbox-badge");
      document.querySelectorAll<HTMLElement>(".filter-chip").forEach((chip) => chip.addEventListener("click", () => {
        const filter = chip.dataset.filter || "all";
        document.querySelectorAll(".filter-chip").forEach((item) => item.classList.remove("bg-primary", "text-on-primary"));
        chip.classList.add("bg-primary", "text-on-primary");
        cards.forEach((card) => card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter));
      }));
      cards.forEach((card) => card.addEventListener("click", () => {
        const img = card.querySelector("img");
        if (image && img) image.src = img.src;
        if (title) title.textContent = card.dataset.title || "";
        if (badge) badge.textContent = card.dataset.badge || "";
        modal?.classList.remove("hidden");
        modal?.classList.add("flex");
      }));
      const closeLightbox = () => { modal?.classList.add("hidden"); modal?.classList.remove("flex"); };
      close?.addEventListener("click", closeLightbox);
      modal?.addEventListener("click", (event) => { if (event.target === modal) closeLightbox(); });
    }

    // Pricing page: weekday / holiday comparison
    if (page === "7") {
      const weekday = document.getElementById("btn-weekday");
      const holiday = document.getElementById("btn-holiday");
      const first = document.getElementById("price-first-hour");
      const extra = document.getElementById("price-extra-hour");
      const full = document.getElementById("price-full-day");
      const activate = (isHoliday: boolean) => {
        weekday?.classList.toggle("bg-primary-container", !isHoliday);
        weekday?.classList.toggle("text-on-primary-container", !isHoliday);
        holiday?.classList.toggle("bg-primary-container", isHoliday);
        holiday?.classList.toggle("text-on-primary-container", isHoliday);
        if (first) first.textContent = isHoliday ? "۲۲۰,۰۰۰" : "۱۸۰,۰۰۰";
        if (extra) extra.textContent = isHoliday ? "۱۵۰,۰۰۰" : "۱۲۰,۰۰۰";
        if (full) full.textContent = isHoliday ? "۵۵۰,۰۰۰" : "۴۵۰,۰۰۰";
      };
      weekday?.addEventListener("click", () => activate(false));
      holiday?.addEventListener("click", () => activate(true));

      // Birthday package and add-on prices are loaded from the database-backed API.
      Promise.all([getBirthdayPackages(), getBookingAddons()]).then(([packages, addons]) => {
        const cards = Array.from(document.querySelectorAll<HTMLElement>("#birthday-packages article"));
        cards.forEach((card, index) => {
          const item = packages[index];
          if (!item) { card.classList.add("hidden"); return; }
          card.classList.remove("hidden");
          const labels = card.querySelectorAll<HTMLElement>("div.flex.items-center.justify-between span");
          if (labels[0]) labels[0].textContent = item.name;
          if (labels[1]) labels[1].textContent = `تا ${toFa(item.max_children)} کودک`;
          const capacity = Array.from(card.querySelectorAll<HTMLElement>("span")).find((node) => (node.textContent || "").includes("کودک"));
          if (capacity) capacity.textContent = `تا ${toFa(item.max_children)} کودک`;
          const price = card.querySelector<HTMLElement>(".font-display-lg-mobile");
          if (price) price.textContent = toFa(item.price);
          const action = card.querySelector<HTMLElement>("a, button");
          if (action) action.textContent = `رزرو ${item.name}`;
        });
        const addonCards = Array.from(document.querySelectorAll<HTMLElement>("#addons > div.grid > div"));
        addonCards.forEach((card, index) => {
          const item = addons[index];
          if (!item) { card.classList.add("hidden"); return; }
          card.classList.remove("hidden");
          const title = card.querySelector<HTMLElement>("h3");
          const price = card.querySelector<HTMLElement>("span.font-body-md");
          if (title) title.textContent = item.name;
          if (price) price.textContent = `${toFa(item.price)} تومان`;
        });
      }).catch((error) => console.error("Could not load live pricing data", error));
    }

    // Contact form: persist the message in PostgreSQL through the API.
    if (page === "8") {
      const form = document.getElementById("contact-form") as HTMLFormElement | null;
      const success = document.getElementById("form-success");
      const error = document.getElementById("contact-error");
      const submitButton = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
      const handleSubmit = async (event: Event) => {
        event.preventDefault();
        if (!form) return;
        const fullName = (document.getElementById("full-name") as HTMLInputElement | null)?.value.trim() || "";
        const phone = toLatinDigits((document.getElementById("phone") as HTMLInputElement | null)?.value.trim() || "");
        const subject = (document.getElementById("subject") as HTMLSelectElement | null)?.value || "general";
        const message = (document.getElementById("message") as HTMLTextAreaElement | null)?.value.trim() || "";
        if (error) { error.textContent = ""; error.classList.add("hidden"); }
        if (success) success.classList.add("hidden");
        if (submitButton) { submitButton.disabled = true; submitButton.dataset.originalText = submitButton.innerText; submitButton.innerText = "در حال ارسال..."; }
        try {
          await createContactMessage({ full_name: fullName, phone, subject, message });
          success?.classList.remove("hidden");
          form.reset();
        } catch (err) {
          if (error) {
            error.textContent = err instanceof Error ? err.message : "ارسال پیام با خطا مواجه شد.";
            error.classList.remove("hidden");
          }
        } finally {
          if (submitButton) { submitButton.disabled = false; submitButton.innerText = submitButton.dataset.originalText || "ارسال پیام"; }
        }
      };
      form?.addEventListener("submit", handleSubmit);
      return () => { form?.removeEventListener("submit", handleSubmit); };
    }

    // Birthday booking wizard: catalog, validation, and persistence.
    if (page === "4") {
      type BookingState = {
        pkgName: string;
        pkgSlug: string;
        pkgPrice: number;
        maxChildren: number;
        date: string;
        time: string;
        addons: string[];
        addonNames: string[];
      };
      const state: BookingState = {
        pkgName: "پکیج ویژه",
        pkgSlug: "special",
        pkgPrice: 4_200_000,
        maxChildren: 20,
        date: "",
        time: "۱۴:۰۰ تا ۱۷:۰۰",
        addons: [],
        addonNames: [],
      };
      const setText = (id: string, value: string) => {
        const element = document.getElementById(id);
        if (element) element.textContent = value;
      };
      const showBookingError = (message: string) => {
        const error = document.getElementById("booking-error");
        if (error) { error.textContent = message; error.classList.remove("hidden"); }
      };
      const clearBookingError = () => {
        const error = document.getElementById("booking-error");
        if (error) { error.textContent = ""; error.classList.add("hidden"); }
      };
      const formatJalali = (value: string) => {
        if (!value) return "انتخاب نشده";
        const parsed = new Date(`${value}T12:00:00`);
        return new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric", month: "long", day: "numeric" }).format(parsed);
      };
      const refreshAvailability = async (eventDate: string) => {
        if (!eventDate) return;
        try {
          const result = await getUnavailableTimeSlots(eventDate);
          const currentDate = (document.getElementById("input-event-date") as HTMLInputElement | null)?.value;
          if (currentDate !== eventDate) return;
          const unavailable = new Set(result.unavailable_time_slots);
          document.querySelectorAll<HTMLButtonElement>(".time-btn[data-value]").forEach((button) => {
            const isUnavailable = unavailable.has(button.dataset.value || "");
            button.disabled = isUnavailable;
            button.classList.toggle("opacity-60", isUnavailable);
            button.classList.toggle("cursor-not-allowed", isUnavailable);
            button.classList.toggle("line-through", isUnavailable);
            if (!isUnavailable && button.dataset.value !== state.time) {
              button.classList.remove("bg-primary-container", "text-on-primary");
              button.classList.add("bg-fresh-mint/20", "text-on-surface", "ring-1", "ring-fresh-mint");
            }
            if (isUnavailable && state.time === button.dataset.value) {
              state.time = "";
              showBookingError("سانس انتخاب‌شده برای این تاریخ دیگر در دسترس نیست. لطفاً سانس دیگری انتخاب کن.");
            }
          });
        } catch (error) {
          console.warn("Could not load availability:", error);
        }
      };
      const calculate = () => {
        let addonsTotal = 0;
        const checked = Array.from(document.querySelectorAll<HTMLInputElement>(".addon-check:checked"));
        state.addons = checked.map((input) => input.dataset.addonSlug || "").filter(Boolean);
        state.addonNames = checked.map((input) => input.value);
        checked.forEach((input) => { addonsTotal += Number.parseInt(input.dataset.price || "0", 10); });
        const formatted = `${toFa(state.pkgPrice + addonsTotal)} تومان`;
        setText("estimated-total", formatted);
        setText("rev-total", formatted);
      };
      const hydrateCatalog = async () => {
        try {
          const [packages, addons] = await Promise.all([getBirthdayPackages(), getBookingAddons()]);
          const packageInputs = Array.from(document.querySelectorAll<HTMLInputElement>('input[name="pkg"]'));
          packageInputs.forEach((input) => {
            const pkg = packages.find((item) => item.slug === input.dataset.packageSlug);
            const label = input.closest("label");
            if (!pkg) { if (label) label.hidden = true; input.disabled = true; return; }
            input.dataset.price = String(pkg.price);
            input.dataset.packageSlug = pkg.slug;
            input.value = pkg.name;
            const name = label?.querySelector<HTMLElement>(".package-name");
            const description = label?.querySelector<HTMLElement>(".package-description");
            const price = label?.querySelector<HTMLElement>(".package-price");
            if (name) name.textContent = pkg.name;
            if (description) description.textContent = pkg.description || `${pkg.max_children} کودک • ${Math.round(pkg.duration_minutes / 60)} ساعت`;
            if (price) price.textContent = `${toFa(pkg.price)} تومان`;
            input.dataset.maxChildren = String(pkg.max_children);
            if (input.checked) {
              state.pkgName = pkg.name;
              state.pkgSlug = pkg.slug;
              state.pkgPrice = pkg.price;
              state.maxChildren = pkg.max_children;
            }
          });
          const addonInputs = Array.from(document.querySelectorAll<HTMLInputElement>(".addon-check"));
          addonInputs.forEach((input) => {
            const addon = addons.find((item) => item.slug === input.dataset.addonSlug);
            const label = input.closest("label");
            if (!addon) { if (label) label.hidden = true; input.disabled = true; return; }
            input.dataset.price = String(addon.price);
            input.dataset.addonSlug = addon.slug;
            input.value = addon.name;
            const name = label?.querySelector<HTMLElement>(".addon-name");
            const price = label?.querySelector<HTMLElement>(".addon-price");
            if (name) name.textContent = addon.name;
            if (price) price.textContent = `${toFa(addon.price)} تومان`;
          });
          calculate();
        } catch (error) {
          // Keep the seeded design values visible when the API is temporarily unavailable.
          console.warn("Could not load PlayCenter catalog:", error);
        }
      };
      const goToStep = (step: number) => {
        document.querySelectorAll<HTMLElement>(".step-panel").forEach((panel) => {
          panel.classList.add("hidden");
          panel.classList.remove("flex");
        });
        const target = document.getElementById(`step-${step}`);
        target?.classList.remove("hidden");
        target?.classList.add("flex");
        const persianSteps = ["۱", "۲", "۳", "۴", "۵"];
        setText("step-badge", `مرحله ${persianSteps[step - 1]} از ۵`);
        const progress = document.getElementById("progress-bar");
        if (progress) progress.style.width = `${step * 20}%`;
        if (step === 5) {
          setText("rev-pkg", state.pkgName);
          setText("rev-datetime", `${formatJalali(state.date)} • ${state.time || "سانس انتخاب نشده"}`);
          setText("rev-addons", state.addonNames.length ? state.addonNames.join("، ") : "ندارد");
          calculate();
        }
      };
      const selectPackage = (input: HTMLInputElement) => {
        state.pkgName = input.value;
        state.pkgSlug = input.dataset.packageSlug || "";
        state.pkgPrice = Number.parseInt(input.dataset.price || "0", 10);
        state.maxChildren = Number.parseInt(input.dataset.maxChildren || "0", 10) || state.maxChildren;
        document.querySelectorAll<HTMLInputElement>('input[name="pkg"]').forEach((item) => { item.checked = item === input; });
        calculate();
        clearBookingError();
        goToStep(2);
        document.getElementById("booking-wizard")?.scrollIntoView({ behavior: "smooth" });
      };
      const updatePackage = (input: HTMLInputElement) => {
        state.pkgName = input.value;
        state.pkgSlug = input.dataset.packageSlug || "";
        state.pkgPrice = Number.parseInt(input.dataset.price || "0", 10);
        state.maxChildren = Number.parseInt(input.dataset.maxChildren || "0", 10) || state.maxChildren;
        calculate();
      };
      const selectTime = (button: HTMLElement, value: string) => {
        state.time = value;
        document.querySelectorAll<HTMLElement>(".time-btn").forEach((item) => {
          item.className = "time-btn py-3 px-3 rounded-2xl bg-fresh-mint/20 text-on-surface font-label-lg text-label-lg ring-1 ring-fresh-mint transition-all";
        });
        button.className = "time-btn py-3 px-3 rounded-2xl bg-primary-container text-on-primary font-label-lg text-label-lg transition-all";
        clearBookingError();
      };
      const submit = async () => {
        clearBookingError();
        const name = (document.getElementById("input-parent") as HTMLInputElement | null)?.value.trim() || "";
        const phone = toLatinDigits((document.getElementById("input-phone") as HTMLInputElement | null)?.value.trim() || "");
        const child = (document.getElementById("input-child") as HTMLInputElement | null)?.value.trim() || "";
        const age = (document.getElementById("input-age") as HTMLInputElement | null)?.value.trim() || "";
        const guestsText = (document.getElementById("input-guests") as HTMLInputElement | null)?.value || "";
        const notes = (document.getElementById("input-notes") as HTMLTextAreaElement | null)?.value.trim() || "";
        const dateInput = document.getElementById("input-event-date") as HTMLInputElement | null;
        state.date = dateInput?.value || "";
        if (!state.pkgSlug) { showBookingError("لطفاً یک پکیج معتبر انتخاب کن."); goToStep(1); return; }
        if (!state.date) { showBookingError("لطفاً تاریخ جشن را انتخاب کن."); goToStep(2); return; }
        if (!state.time) { showBookingError("لطفاً سانس زمانی را انتخاب کن."); goToStep(2); return; }
        if (!name || !phone) { showBookingError("نام والد و شماره موبایل را وارد کن."); goToStep(4); return; }
        const guestCount = guestsText ? parseCount(guestsText) : null;
        if (guestCount !== null && state.maxChildren && guestCount > state.maxChildren) {
          showBookingError(`تعداد مهمان این پکیج حداکثر ${toFa(state.maxChildren)} کودک است.`);
          goToStep(4);
          return;
        }

        const button = document.querySelector<HTMLButtonElement>('[data-action="submit-reservation"]');
        if (button) { button.disabled = true; button.dataset.originalText = button.innerText; button.innerText = "در حال ثبت درخواست..."; }
        try {
          const response = await createBookingRequest({
            package_slug: state.pkgSlug,
            event_date: state.date,
            time_slot: state.time,
            selected_addons: state.addons,
            parent_name: name,
            phone,
            child_name: child || null,
            child_age: age || null,
            guest_count: guestCount,
            notes: notes || null,
          });
          document.querySelectorAll<HTMLElement>(".step-panel").forEach((panel) => { panel.classList.add("hidden"); panel.classList.remove("flex"); });
          setText("step-badge", "درخواست ثبت شد");
          setText("reservation-reference", response.reference_code);
          document.getElementById("success-card")?.classList.remove("hidden");
          document.getElementById("success-card")?.classList.add("flex");
        } catch (error) {
          showBookingError(error instanceof Error ? error.message : "ثبت درخواست با خطا مواجه شد.");
        } finally {
          if (button) { button.disabled = false; button.innerText = button.dataset.originalText || "ثبت درخواست رزرو"; }
        }
      };
      const reset = () => {
        document.getElementById("success-card")?.classList.add("hidden");
        document.getElementById("success-card")?.classList.remove("flex");
        (document.getElementById("input-parent") as HTMLInputElement | null)?.form?.reset();
        ["input-parent", "input-phone", "input-child", "input-age", "input-guests", "input-notes", "input-event-date"].forEach((id) => {
          const input = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null;
          if (input) input.value = "";
        });
        document.querySelectorAll<HTMLInputElement>(".addon-check").forEach((input) => { input.checked = false; });
        const special = document.querySelector<HTMLInputElement>('input[name="pkg"][data-package-slug="special"]');
        if (special) { special.checked = true; updatePackage(special); }
        state.date = "";
        state.time = "۱۴:۰۰ تا ۱۷:۰۰";
        const defaultTime = Array.from(document.querySelectorAll<HTMLElement>(".time-btn")).find((item) => item.dataset.value === state.time);
        if (defaultTime) selectTime(defaultTime, state.time);
        calculate();
        clearBookingError();
        goToStep(1);
      };
      const dateInput = document.getElementById("input-event-date") as HTMLInputElement | null;
      if (dateInput) {
        const now = new Date();
        dateInput.min = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
        dateInput.addEventListener("change", () => {
          state.date = dateInput.value;
          clearBookingError();
          void refreshAvailability(state.date);
        });
      }
      const handleClick = (event: Event) => {
        const target = (event.target as HTMLElement).closest<HTMLElement>("[data-action]");
        if (!target) return;
        const action = target.dataset.action;
        if (action === "select-package") {
          const slug = target.dataset.packageSlug;
          const input = target.querySelector<HTMLInputElement>('input[name="pkg"]')
            || (slug ? document.querySelector<HTMLInputElement>(`input[name="pkg"][data-package-slug="${slug}"]`) : null);
          if (input) selectPackage(input);
        }
        if (action === "go-step") { clearBookingError(); goToStep(Number(target.dataset.step || 1)); }
        if (action === "select-time") selectTime(target, target.dataset.value || "");
        if (action === "submit-reservation") void submit();
        if (action === "reset-wizard") reset();
      };
      const handleChange = (event: Event) => {
        const target = event.target as HTMLInputElement;
        if (target.matches('[data-action="update-package"]')) updatePackage(target);
        if (target.matches('[data-action="calculate-total"]')) calculate();
      };
      document.addEventListener("click", handleClick);
      document.addEventListener("change", handleChange);
      void hydrateCatalog();
      calculate();
      // When a parent is signed in, prefill their profile details in the booking form.
      try {
        const customerToken = window.localStorage.getItem(CUSTOMER_TOKEN_KEY);
        if (customerToken) {
          void getCustomerMe(customerToken).then((profile) => {
            const nameInput = document.getElementById("input-parent") as HTMLInputElement | null;
            const phoneInput = document.getElementById("input-phone") as HTMLInputElement | null;
            if (nameInput && !nameInput.value) nameInput.value = profile.full_name;
            if (phoneInput && !phoneInput.value) phoneInput.value = profile.phone;
          }).catch((error) => { console.warn("Could not prefill the customer profile:", error); });
        }
      } catch { /* localStorage may be unavailable in strict browser contexts */ }
      return () => {
        document.removeEventListener("click", handleClick);
        document.removeEventListener("change", handleChange);
      };
    }
  }, [page]);

  return null;
}
