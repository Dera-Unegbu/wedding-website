(() => {
  const invitationConfig = window.WEDDING_INVITATION_CONFIG || {};
  const WHATSAPP_HOST_NUMBER = invitationConfig.whatsappNumber || "";
  const RSVP_ENDPOINT = "/api/rsvp";
  const weddingTime = new Date("2027-01-26T08:00:00+05:30").getTime();

  const installInvitationEnhancements = () => {
    const styles = document.createElement("style");
    styles.textContent = `
      .wi-cover {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: grid;
        min-height: 100vh;
        min-height: 100svh;
        place-items: center;
        overflow-y: auto;
        padding: 28px 20px;
        background: radial-gradient(circle at 50% 42%, #f8efdc, #b9c9ad 82%);
        perspective: 1200px;
        transition: opacity 1100ms ease, visibility 1100ms ease;
      }
      .wi-cover.is-fading { visibility: hidden; opacity: 0; pointer-events: none; }
      .wi-cover-card {
        position: relative;
        display: block;
        width: min(100%, 520px);
        height: min(58svh, 390px);
        min-height: 300px;
        padding: 0;
        border: 1px solid #8e9b78;
        border-radius: 14px 14px 22px 22px;
        background: linear-gradient(145deg, #dce3cc, #aebd9c);
        box-shadow: 0 24px 70px #33271945, inset 0 0 0 8px #f8efdc;
        cursor: pointer;
        transform-style: preserve-3d;
        animation: wi-card-arrive 1s ease both;
      }
      .wi-envelope-letter {
        position: absolute;
        inset: 10% 12%;
        display: grid;
        align-content: center;
        justify-items: center;
        border: 1px solid #d9c28f;
        border-radius: 8px;
        background: #fffaf0;
        box-shadow: 0 8px 24px #33271924;
        color: #5f250f;
        text-align: center;
        transform: translateY(23%);
        transition: transform 850ms cubic-bezier(.2,.7,.25,1);
        z-index: 1;
      }
      .wi-cover-kicker {
        color: #65764f;
        font: 600 0.8rem/1.5 Georgia, "Times New Roman", serif;
        letter-spacing: 0.22em;
        text-transform: uppercase;
      }
      .wi-cover-names {
        margin: 0;
        color: #8e3c2a;
        font: 400 clamp(2.2rem, 9vw, 3.4rem)/1.08 "Brush Script MT", "Segoe Script", cursive;
      }
      .wi-cover-ampersand {
        display: block;
        margin: 5px 0;
        color: #b0843a;
        font-size: 0.7em;
      }
      .wi-envelope-flap {
        position: absolute;
        inset: 0 0 auto;
        height: 62%;
        clip-path: polygon(0 0, 100% 0, 50% 100%);
        background: linear-gradient(145deg, #cbd6b8, #9eaf8a);
        transform-origin: 50% 0;
        transition: transform 850ms cubic-bezier(.2,.7,.25,1);
        backface-visibility: hidden;
        z-index: 4;
      }
      .wi-envelope-flap::after {
        position: absolute;
        inset: 0;
        clip-path: polygon(0 0, 100% 0, 50% 100%);
        border-bottom: 1px solid #8e9b78;
        content: "";
      }
      .wi-envelope-front {
        position: absolute;
        inset: 0;
        clip-path: polygon(0 46%, 50% 78%, 100% 46%, 100% 100%, 0 100%);
        background: linear-gradient(145deg, #dce3cc, #b9c9a6);
        pointer-events: none;
        z-index: 3;
      }
      .wi-envelope-seal {
        position: absolute;
        top: 58%;
        left: 50%;
        display: grid;
        width: 56px;
        height: 56px;
        place-items: center;
        border: 2px solid #e8d6a8;
        border-radius: 50%;
        background: linear-gradient(145deg, #c9a458, #a8782c);
        box-shadow: 0 3px 12px #33271940;
        color: #fffaf0;
        font-size: 1.5rem;
        transform: translate(-50%, -50%);
        transition: opacity 250ms ease;
        z-index: 5;
      }
      .wi-cover-hint {
        margin: 22px 0 0;
        color: #5f250f;
        font: 600 0.8rem/1.5 Georgia, "Times New Roman", serif;
        letter-spacing: 0.12em;
        text-align: center;
        text-transform: uppercase;
      }
      .wi-cover.is-opening .wi-envelope-flap { transform: rotateX(180deg); }
      .wi-cover.is-opening .wi-envelope-letter { transform: translateY(-43%); }
      .wi-cover.is-opening .wi-envelope-seal { opacity: 0; }
      @keyframes wi-card-arrive {
        from { opacity: 0; transform: translateY(20px) scale(0.98); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      .wi-event-note {
        margin: 0 0 1.1rem;
        color: #5f250f;
        font-size: clamp(1rem, 2.8cqw, 1.2rem);
        line-height: 1.7;
      }
      .wi-event-outfit { display: block; margin-top: 0.4rem; color: #80563c; font-style: italic; }
      .wi-event-schedule span { display: block; margin: 0.2rem 0; }
      .JvXi-a_sceneArt { background: #e8ddcb; }
      .JvXi-a_sceneArt img { object-position: center 30%; }
      .JvXi-a_cardDate { font-size: clamp(1rem, 3cqw, 1.25rem) !important; letter-spacing: 0.08em; }
      .JvXi-a_cardName { font-size: min(10cqw, 46px) !important; line-height: 1.1 !important; }
      .JvXi-a_cardFacts { row-gap: 1.2rem; }
      .JvXi-a_cardFacts dt { margin-bottom: 0.4rem; font-size: clamp(0.7rem, 2.5cqw, 0.85rem) !important; }
      .JvXi-a_cardFacts dd { font-size: clamp(1rem, 3cqw, 1.2rem) !important; line-height: 1.65; }
      .JvXi-a_cardFacts dd span { font-size: clamp(0.9rem, 2.7cqw, 1.05rem); line-height: 1.55; }
      .wi-map-section { padding: clamp(42px, 8vw, 88px) 20px; background: #f5ecdd; color: #5f250f; }
      .wi-map-inner { width: min(100%, 1056px); margin: 0 auto; }
      .wi-map-heading { margin: 0; color: #8e3c2a; font: 400 clamp(2.5rem, 7vw, 4rem)/1.15 "Brush Script MT", "Segoe Script", cursive; text-align: center; }
      .wi-map-divider { margin: 12px auto 30px; color: #b0843a; text-align: center; }
      .wi-map-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; }
      .wi-map-card { overflow: hidden; border: 1px solid #d5bd85; border-radius: 18px; background: #fffaf0; box-shadow: 0 12px 30px #5f250f18; }
      .wi-map-copy { min-height: 112px; padding: 22px 24px 14px; }
      .wi-map-name { margin: 0; font: 600 1.5rem/1.3 Georgia, "Times New Roman", serif; }
      .wi-map-address { margin: 8px 0 0; color: #80563c; font-size: 1rem; line-height: 1.55; }
      .wi-map-frame { display: block; width: 100%; height: 310px; border: 0; }
      .wi-map-action { display: block; width: fit-content; margin: 16px auto 20px; padding: 11px 22px; border-radius: 999px; background: #ab5626; color: #fff6ee; font: 700 0.78rem/1.2 Georgia, "Times New Roman", serif; letter-spacing: 0.1em; text-decoration: none; text-transform: uppercase; }
      .wi-map-action:hover { background: #843e1e; }
      .wi-scratch-card { position: relative; width: min(100%, 448px); height: 136px; margin: 18px auto 0; overflow: hidden; border: 1px solid #d5bd85; border-radius: 16px; background: #fffaf0; box-shadow: 0 10px 30px #5f250f24; }
      .wi-scratch-underlay { display: flex; height: 100%; flex-direction: column; align-items: center; justify-content: center; }
      .wi-scratch-label { color: #65764f; font: 600 0.75rem/1.4 Georgia, "Times New Roman", serif; letter-spacing: 0.22em; text-transform: uppercase; }
      .wi-scratch-date { margin: 8px 0 0; color: #8e3c2a; font: 400 clamp(1.7rem, 6vw, 2.25rem)/1.15 "Brush Script MT", "Segoe Script", cursive; }
      .wi-scratch-canvas { position: absolute; inset: 0; width: 100%; height: 100%; touch-action: none; cursor: crosshair; transition: opacity 450ms ease; }
      .wi-scratch-canvas.is-cleared { opacity: 0; pointer-events: none; }
      .wi-scratch-instruction { margin: 10px 0 0; color: #80563c; font-size: 0.95rem; text-align: center; }
      .wi-scratch-button { display: block; margin: 10px auto 0; padding: 0; border: 0; background: none; color: #8e3c2a; cursor: pointer; font: 600 0.9rem Georgia, "Times New Roman", serif; text-decoration: underline; text-underline-offset: 3px; }
      .wi-scratch-countdown { display: flex; justify-content: center; gap: 10px; margin: 18px auto 0; opacity: 0; transform: translateY(8px); transition: opacity 450ms ease, transform 450ms ease; }
      .wi-scratch-countdown.is-visible { opacity: 1; transform: translateY(0); }
      .wi-scratch-unit { display: grid; width: 68px; min-height: 64px; place-content: center; border: 1px solid #d5bd85; border-radius: 12px; background: #fffaf0; text-align: center; }
      .wi-scratch-value { color: #8e3c2a; font-size: 1.3rem; font-weight: 700; }
      .wi-scratch-caption { margin-top: 3px; color: #65764f; font-size: 0.62rem; letter-spacing: 0.1em; text-transform: uppercase; }
      .wi-gallery-count { min-width: 4.5em; text-align: center; }
      .JvXi-a_heroName { font-size: clamp(2.5rem, 8vw, 5.5rem) !important; line-height: 1.15 !important; }
      .JvXi-a_eventsIntro, .JvXi-a_storyAct p, .JvXi-a_factBody { line-height: 1.8 !important; }
      .JvXi-a_eventsIntro { font-size: clamp(1.1rem, 4.8cqw, 1.55rem) !important; }
      .JvXi-a_factsHeading { font-size: clamp(2.5rem, 7vw, 4rem) !important; }
      .JvXi-a_galleryHeading { font-size: clamp(2.5rem, 7vw, 4.2rem) !important; }
      .JvXi-a_rsvpCard { padding: clamp(24px, 5vw, 48px) !important; }
      .JvXi-a_rsvpHead h2 { font-size: clamp(2.25rem, 7vw, 3.5rem) !important; }
      @media (max-width: 700px) {
        .wi-cover-card { height: min(52svh, 340px); min-height: 280px; }
        .wi-envelope-letter { inset: 9% 8%; }
        .wi-envelope-seal { width: 48px; height: 48px; }
        .wi-cover-hint { margin-top: 16px; }
        .wi-map-grid { grid-template-columns: 1fr; }
        .wi-map-copy { min-height: 0; }
        .wi-map-frame { height: 270px; }
        .wi-scratch-countdown { gap: 6px; }
        .wi-scratch-unit { width: min(21vw, 68px); }
      }
      @media (prefers-reduced-motion: reduce) {
        .wi-cover, .wi-cover-card, .wi-envelope-flap, .wi-envelope-letter, .wi-envelope-seal, .wi-scratch-canvas, .wi-scratch-countdown { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
      }
    `;
    document.head.append(styles);

    const cover = document.createElement("section");
    cover.className = "wi-cover";
    cover.setAttribute("aria-label", "Wedding invitation cover");
    cover.innerHTML = `
      <button class="wi-cover-card" id="wi-open-invitation" type="button" aria-label="Open the wedding invitation for Saumya and Archit">
        <span class="wi-envelope-letter">
          <span class="wi-cover-kicker">Wedding Invitation</span>
          <span class="wi-cover-names">Saumya<span class="wi-cover-ampersand">&amp;</span>Archit</span>
          <span class="wi-cover-kicker">24 - 27 January 2027 · Kanpur</span>
        </span>
        <span class="wi-envelope-front" aria-hidden="true"></span>
        <span class="wi-envelope-flap" aria-hidden="true"></span>
        <span class="wi-envelope-seal" aria-hidden="true">❀</span>
      </button>
      <p class="wi-cover-hint">Tap the envelope or scroll to open</p>
    `;
    document.body.prepend(cover);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    let coverOpened = false;
    const openCover = () => {
      if (coverOpened) return;
      coverOpened = true;
      cover.classList.add("is-opening");
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const revealDuration = reducedMotion ? 50 : 1200;
      const fadeDuration = reducedMotion ? 50 : 1100;
      window.setTimeout(() => {
        cover.classList.add("is-fading");
        window.setTimeout(() => {
          cover.remove();
          document.body.style.overflow = originalOverflow;
        }, fadeDuration);
      }, revealDuration);
    };
    cover.querySelector("#wi-open-invitation").addEventListener("click", openCover);
    cover.addEventListener("wheel", (event) => {
      if (Math.abs(event.deltaY) > 8) openCover();
    }, { passive: true });
    let touchStartY = null;
    cover.addEventListener("touchstart", (event) => {
      touchStartY = event.changedTouches[0]?.clientY ?? null;
    }, { passive: true });
    cover.addEventListener("touchend", (event) => {
      const touchEndY = event.changedTouches[0]?.clientY;
      if (touchStartY !== null && touchEndY !== undefined && Math.abs(touchStartY - touchEndY) > 32) {
        openCover();
      }
      touchStartY = null;
    }, { passive: true });

    const localAsset = (name) => `/invite/gkdk/invitation-2/assets/${name}`;
    const venues = {
      pristine: {
        name: "The Pristine Hotel",
        address: "111/18 A, GT Rd, Harsh Nagar, Kanpur, Uttar Pradesh 208012, India",
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2938.9786129141467!2d80.30925957452372!3d26.474513676910945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c39e0c208a76f%3A0xf8abe18b0b959280!2sThe%20Pristine%20Hotel!5e1!3m2!1sen!2sae!4v1797365863434!5m2!1sen!2sae",
        directions: "https://www.google.com/maps/dir/?api=1&destination=26.474513676910945%2C80.30925957452372",
      },
      vatika: {
        name: "Lav Kush Vatika",
        address: "H796+9WW, Resort Rd, New Kanpur City, Uttar Pradesh 209217, India",
        map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2936.561657140525!2d80.262503!3d26.568968599999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c31982c1dd013%3A0xfd4e3bc701f0d566!2sLav%20Kush%20Vatika!5e1!3m2!1sen!2sae!4v1797366043236!5m2!1sen!2sae",
        directions: "https://www.google.com/maps/dir/?api=1&destination=26.5689686%2C80.262503",
      },
    };

    const auspiciousCardImage = localAsset("couple-illustration.jpeg");
    const eventData = [
      {
        id: "tilak",
        date: "SUN · JAN 24, 2027",
        name: "Tilak",
        description: "A warm beginning to our wedding celebrations",
        time: ["02:00 PM"],
        venue: venues.pristine,
        image: auspiciousCardImage,
        alt: "Illustrated portrait of Saumya and Archit in wedding attire",
      },
      {
        id: "engagement",
        date: "SUNDAY · JAN 24, 2027",
        name: "Engagement",
        description: "Sangeet Night & Rings Exchange",
        outfit: "Outfit: Shimmery & Glittery",
        time: ["07:00 PM onwards"],
        venue: venues.pristine,
        image: auspiciousCardImage,
        alt: "Illustrated portrait of Saumya and Archit in wedding attire",
      },
      {
        id: "haldi",
        date: "TUE · JAN 26, 2027",
        name: "Haldi",
        description: "Haldi Celebration",
        outfit: "Outfit: Light Yellow and Green",
        time: ["09:00 AM"],
        venue: venues.vatika,
        image: auspiciousCardImage,
        alt: "Illustrated portrait of Saumya and Archit in wedding attire",
      },
      {
        id: "vachanam",
        date: "TUE, 26 JAN 2027",
        name: "Vachanam",
        description: "The wedding celebration",
        time: ["Baraat Procession - 5:30 PM", "Jaimala - 9:00 PM", "WEDNESDAY, 27 JAN 2027 · Vidai - 8:00 AM"],
        venue: venues.vatika,
        image: auspiciousCardImage,
        alt: "Illustrated portrait of Saumya and Archit in wedding attire",
      },
    ];

    const timeline = document.querySelector(".JvXi-a_timeline");
    const rows = timeline && timeline.querySelector(".JvXi-a_rows");
    const rowTemplate = rows && rows.querySelector(".JvXi-a_row");
    if (!rows || !rowTemplate) {
      console.error("Could not render ceremony details: the event timeline is missing.");
      return;
    }

    const makeDetail = (label, values) => {
      const wrapper = document.createElement("div");
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = label;
      values.forEach((value) => {
        const line = document.createElement("span");
        line.textContent = value;
        description.append(line);
      });
      if (label === "Time" && values.length > 1) description.classList.add("wi-event-schedule");
      wrapper.append(term, description);
      return wrapper;
    };

    const newRows = eventData.map((event, index) => {
      const row = rowTemplate.cloneNode(true);
      row.id = `wi-row-${event.id}`;
      row.dataset.side = index % 2 === 0 ? "left" : "right";
      const article = row.querySelector(".JvXi-a_card");
      article.id = `wi-event-${event.id}`;
      row.querySelector(".JvXi-a_cardDate").textContent = event.date;
      row.querySelector(".JvXi-a_cardName").textContent = event.name;

      const eventImage = row.querySelector(".JvXi-a_sceneArt img");
      if (eventImage) {
        eventImage.src = event.image;
        eventImage.alt = event.alt;
        eventImage.removeAttribute("srcset");
        eventImage.removeAttribute("sizes");
        eventImage.loading = "lazy";
        eventImage.decoding = "async";
      }

      const details = row.querySelector(".JvXi-a_cardFacts");
      const note = document.createElement("p");
      note.className = "wi-event-note";
      note.textContent = event.description;
      if (event.outfit) {
        const outfit = document.createElement("span");
        outfit.className = "wi-event-outfit";
        outfit.textContent = event.outfit;
        note.append(outfit);
      }
      details.before(note);
      details.replaceChildren(
        makeDetail("Time", event.time),
        makeDetail("Venue", [event.venue.name]),
      );

      const locationLink = row.querySelector(".JvXi-a_mapLink");
      locationLink.href = event.venue.directions;
      locationLink.textContent = "View location";
      const venueDescription = details.querySelector("dd");
      venueDescription.append(document.createElement("br"));
      const address = document.createElement("span");
      address.textContent = event.venue.address;
      venueDescription.append(address);
      return row;
    });
    rows.replaceChildren(...newRows);

    const mapSection = document.createElement("section");
    mapSection.className = "wi-map-section";
    mapSection.setAttribute("aria-labelledby", "wi-map-heading");
    const mapInner = document.createElement("div");
    mapInner.className = "wi-map-inner";
    mapInner.innerHTML = `
      <h2 class="wi-map-heading" id="wi-map-heading">Find Your Way</h2>
      <p class="wi-map-divider" aria-hidden="true">❀</p>
      <div class="wi-map-grid"></div>
    `;
    const mapGrid = mapInner.querySelector(".wi-map-grid");
    [venues.pristine, venues.vatika].forEach((venue) => {
      const card = document.createElement("article");
      card.className = "wi-map-card";
      const copy = document.createElement("div");
      copy.className = "wi-map-copy";
      const name = document.createElement("h3");
      name.className = "wi-map-name";
      name.textContent = venue.name;
      const address = document.createElement("p");
      address.className = "wi-map-address";
      address.textContent = venue.address;
      const frame = document.createElement("iframe");
      frame.className = "wi-map-frame";
      frame.title = `Map of ${venue.name}`;
      frame.src = venue.map;
      frame.loading = "lazy";
      frame.referrerPolicy = "strict-origin-when-cross-origin";
      frame.allowFullscreen = true;
      const directions = document.createElement("a");
      directions.className = "wi-map-action";
      directions.href = venue.directions;
      directions.target = "_blank";
      directions.rel = "noopener noreferrer";
      directions.textContent = "Get directions";
      copy.append(name, address);
      card.append(copy, frame, directions);
      mapGrid.append(card);
    });
    mapSection.append(mapInner);
    timeline.after(mapSection);

    const factsHeading = document.querySelector(".JvXi-a_factsHeading");
    const factsContainer = factsHeading && factsHeading.parentElement;
    if (factsHeading && factsContainer) {
      factsHeading.textContent = "Scratch to Reveal";
      factsContainer.querySelector(".JvXi-a_facts")?.remove();

      const scratch = document.createElement("div");
      scratch.className = "wi-scratch-card";
      scratch.innerHTML = `
        <div class="wi-scratch-underlay">
          <span class="wi-scratch-label">Our wedding celebrations</span>
          <p class="wi-scratch-date">24 - 27 January, 2027</p>
        </div>
        <canvas class="wi-scratch-canvas" aria-hidden="true"></canvas>
      `;
      const revealButton = document.createElement("button");
      revealButton.className = "wi-scratch-button";
      revealButton.type = "button";
      revealButton.textContent = "Tap to reveal the date";
      const instruction = document.createElement("p");
      instruction.className = "wi-scratch-instruction";
      instruction.textContent = "Scratch the card or tap the link above.";
      const countdown = document.createElement("div");
      countdown.className = "wi-scratch-countdown";
      countdown.setAttribute("aria-live", "polite");
      countdown.dataset.target = "2027-01-26T17:30:00+05:30";
      ["Days", "Hours", "Minutes", "Seconds"].forEach((unit) => {
        const item = document.createElement("div");
        item.className = "wi-scratch-unit";
        const value = document.createElement("span");
        value.className = "wi-scratch-value";
        value.dataset.unit = unit.toLowerCase();
        value.textContent = "00";
        const label = document.createElement("span");
        label.className = "wi-scratch-caption";
        label.textContent = unit;
        item.append(value, label);
        countdown.append(item);
      });
      factsContainer.append(scratch, instruction, revealButton, countdown);

      const canvas = scratch.querySelector(".wi-scratch-canvas");
      const context = canvas.getContext("2d");
      let isScratching = false;
      let scratchMoves = 0;
      let revealed = false;
      let countdownTimer;

      const paintScratchLayer = () => {
        if (!context || revealed) return;
        const bounds = canvas.getBoundingClientRect();
        if (!bounds.width || !bounds.height) return;
        const pixelRatio = window.devicePixelRatio || 1;
        canvas.width = Math.round(bounds.width * pixelRatio);
        canvas.height = Math.round(bounds.height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        context.globalCompositeOperation = "source-over";
        const gold = context.createLinearGradient(0, 0, bounds.width, bounds.height);
        gold.addColorStop(0, "#e9c98a");
        gold.addColorStop(0.45, "#c9973f");
        gold.addColorStop(0.6, "#f3dda6");
        gold.addColorStop(1, "#b9873a");
        context.fillStyle = gold;
        context.fillRect(0, 0, bounds.width, bounds.height);
        context.fillStyle = "#5a3d1a";
        context.font = "600 14px Georgia, serif";
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.fillText("SCRATCH TO REVEAL", bounds.width / 2, bounds.height / 2);
      };

      const updateCountdown = () => {
        const target = new Date(countdown.dataset.target).getTime();
        const difference = Math.max(0, target - Date.now());
        const values = {
          days: Math.floor(difference / 86400000),
          hours: Math.floor(difference / 3600000) % 24,
          minutes: Math.floor(difference / 60000) % 60,
          seconds: Math.floor(difference / 1000) % 60,
        };
        Object.entries(values).forEach(([unit, value]) => {
          const output = countdown.querySelector(`[data-unit="${unit}"]`);
          if (output) output.textContent = String(value).padStart(2, "0");
        });
      };

      const revealDate = () => {
        if (revealed) return;
        revealed = true;
        canvas.classList.add("is-cleared");
        countdown.classList.add("is-visible");
        revealButton.hidden = true;
        updateCountdown();
        countdownTimer = window.setInterval(updateCountdown, 1000);
      };

      const scratchAt = (event) => {
        if (!isScratching || revealed || !context) return;
        const bounds = canvas.getBoundingClientRect();
        context.globalCompositeOperation = "destination-out";
        context.beginPath();
        context.arc(event.clientX - bounds.left, event.clientY - bounds.top, 24, 0, Math.PI * 2);
        context.fill();
        scratchMoves += 1;
        if (scratchMoves % 6 !== 0) return;
        const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
        let transparentPixels = 0;
        let sampledPixels = 0;
        for (let alphaIndex = 3; alphaIndex < pixels.length; alphaIndex += 16) {
          sampledPixels += 1;
          if (pixels[alphaIndex] === 0) transparentPixels += 1;
        }
        if (sampledPixels && transparentPixels / sampledPixels > 0.18) revealDate();
      };

      canvas.addEventListener("pointerdown", (event) => {
        if (revealed) return;
        isScratching = true;
        canvas.setPointerCapture(event.pointerId);
        scratchAt(event);
      });
      canvas.addEventListener("pointermove", scratchAt);
      canvas.addEventListener("pointerup", () => { isScratching = false; });
      canvas.addEventListener("pointercancel", () => { isScratching = false; });
      revealButton.addEventListener("click", revealDate);
      window.addEventListener("resize", paintScratchLayer);
      window.addEventListener("pagehide", () => window.clearInterval(countdownTimer), { once: true });
      window.requestAnimationFrame(paintScratchLayer);
    }

    const carousel = document.querySelector(".JvXi-a_carousel");
    const track = carousel && carousel.querySelector(".JvXi-a_track");
    const nav = carousel && carousel.querySelector(".JvXi-a_carouselNav");
    if (track && nav) {
      const newPhotos = [
        { src: localAsset("couple-portrait.jpeg"), alt: "Saumya and Archit together" },
        { src: localAsset("saumya-portrait.jpeg"), alt: "Saumya in a purple embroidered outfit" },
        { src: localAsset("archit-portrait.jpeg"), alt: "Archit in an embroidered ivory sherwani" },
      ];
      const slideTemplate = track.querySelector(".JvXi-a_slide");
      if (!slideTemplate) {
        console.error("Could not update the photo carousel: its slide template is missing.");
      } else {
        const photoCount = newPhotos.length;
        const slides = Array.from({ length: 3 }, () =>
          newPhotos.map((photo, photoIndex) => {
            const slide = slideTemplate.cloneNode(true);
            const image = slide.querySelector("img");
            const button = slide.querySelector(".JvXi-a_slidePhoto");
            image.src = photo.src;
            image.alt = photo.alt;
            image.removeAttribute("srcset");
            image.removeAttribute("sizes");
            image.loading = "lazy";
            image.decoding = "async";
            button.setAttribute("aria-label", `Photo ${photoIndex + 1}: ${photo.alt}`);
            slide.setAttribute("aria-hidden", "true");
            slide.querySelector(".JvXi-a_slideCaption")?.remove();
            return slide;
          }),
        ).flat();
        track.replaceChildren(...slides);
        const counter = nav.querySelector(".JvXi-a_carouselCount");
        counter?.setAttribute("aria-live", "polite");
        counter?.setAttribute("aria-atomic", "true");
        const arrows = Array.from(nav.querySelectorAll(".JvXi-a_carouselArrow"));
        const previous = arrows.find((button) => button.getAttribute("aria-label") === "Previous photo");
        const next = arrows.find((button) => button.getAttribute("aria-label") === "Next photo");
        let activeIndex = 0;
        const setTrackScrollBehavior = (behavior) => {
          track.style.scrollBehavior = behavior;
        };

        const setActiveSlide = () => {
          const trackBounds = track.getBoundingClientRect();
          const trackCenter = trackBounds.left + track.clientWidth / 2;
          let closestIndex = 0;
          let closestDistance = Infinity;
          slides.forEach((slide, index) => {
            const slideBounds = slide.getBoundingClientRect();
            const slideCenter = slideBounds.left + slideBounds.width / 2;
            const distance = Math.abs(trackCenter - slideCenter);
            if (distance < closestDistance) {
              closestDistance = distance;
              closestIndex = index;
            }
          });
          activeIndex = closestIndex % photoCount;
          slides.forEach((slide, index) => {
            const active = index === closestIndex;
            slide.toggleAttribute("data-active", active);
            slide.setAttribute("aria-hidden", String(!active));
            const button = slide.querySelector(".JvXi-a_slidePhoto");
            button.tabIndex = active ? 0 : -1;
          });
          if (counter) counter.textContent = `${activeIndex + 1} / ${photoCount}`;

          if (closestIndex < photoCount || closestIndex >= photoCount * 2) {
            const pairedIndex = closestIndex < photoCount
              ? closestIndex + photoCount
              : closestIndex - photoCount;
            setTrackScrollBehavior("auto");
            track.scrollLeft +=
              slides[pairedIndex].getBoundingClientRect().left -
              slides[closestIndex].getBoundingClientRect().left;
            window.requestAnimationFrame(() => setTrackScrollBehavior(""));
          }
        };

        const goToSlide = (index) => {
          const safeIndex = (index + photoCount) % photoCount;
          slides[photoCount + safeIndex].scrollIntoView({
            behavior: "smooth",
            block: "nearest",
            inline: "center",
          });
          activeIndex = safeIndex;
        };
        previous?.addEventListener("click", () => goToSlide(activeIndex - 1));
        next?.addEventListener("click", () => goToSlide(activeIndex + 1));
        track.addEventListener("scroll", () => window.requestAnimationFrame(setActiveSlide), { passive: true });
        const trackBounds = track.getBoundingClientRect();
        const initialSlideBounds = slides[photoCount].getBoundingClientRect();
        track.scrollLeft +=
          initialSlideBounds.left +
          initialSlideBounds.width / 2 -
          (trackBounds.left + track.clientWidth / 2);
        setActiveSlide();
      }
    }
  };

  installInvitationEnhancements();

  const clock = document.querySelector(".JvXi-a_clock");
  const clockValues = clock
    ? Array.from(clock.querySelectorAll(".JvXi-a_clockValue"))
    : [];

  if (clock && clockValues.length === 4) {
    const updateClock = () => {
      const remaining = Math.max(0, weddingTime - Date.now());
      let totalSeconds = Math.floor(remaining / 1000);
      const days = Math.floor(totalSeconds / 86400);
      totalSeconds %= 86400;
      const hours = Math.floor(totalSeconds / 3600);
      totalSeconds %= 3600;
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;
      const values = [days, hours, minutes, seconds];

      values.forEach((value, index) => {
        clockValues[index].textContent = String(value).padStart(index ? 2 : 1, "0");
      });

      clock.setAttribute(
        "aria-label",
        remaining === 0
          ? "The wedding day has arrived"
          : `${days} days, ${hours} hours, ${minutes} minutes, and ${seconds} seconds to go`,
      );
    };

    updateClock();
    window.setInterval(updateClock, 1000);
  }

  document.querySelectorAll("p").forEach((paragraph) => {
    if (paragraph.textContent.toLowerCase().includes("timing")) {
      paragraph.textContent =
        "Proof that God's timing is always better than our own \uD83E\uDD0D";
    }
  });

  const hashtagStage = document.querySelector(".JvXi-a_htStage");
  if (hashtagStage) {
    hashtagStage.dataset.stamp = "shown";
    hashtagStage.querySelectorAll(".JvXi-a_htCh").forEach((letter) => {
      letter.style.animation = "none";
      letter.style.color = "#ab5626";
      letter.style.webkitTextFillColor = "#ab5626";
      letter.style.opacity = "1";
      letter.style.visibility = "visible";
    });
  }

  const hashtagButton = document.querySelector(".JvXi-a_htCopy");
  if (hashtagButton) {
    const hashtagStatus = document.createElement("span");
    hashtagStatus.className = "sr-only";
    hashtagStatus.setAttribute("role", "status");
    hashtagStatus.setAttribute("aria-live", "polite");
    hashtagButton.after(hashtagStatus);

    hashtagButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("#SaumyaWedsArchit");
        hashtagStatus.textContent = "Hashtag copied.";
      } catch (error) {
        console.error("Could not copy the wedding hashtag.", error);
        hashtagStatus.textContent =
          "Could not copy the hashtag. Please select and copy it manually.";
      }
    });
  }

  const canonicalLink = document.querySelector('link[rel="canonical"]');
  const shareUrl = new URL("/invite", window.location.origin);
  if (canonicalLink) canonicalLink.href = shareUrl.href;
  const openGraphUrl = document.querySelector('meta[property="og:url"]');
  if (openGraphUrl) openGraphUrl.content = shareUrl.href;

  const invitationTitle = "Saumya Misra & Archit Sharma";
  const invitationMessage = `You're invited to ${invitationTitle}! ${shareUrl.href}`;
  const encodedMessage = encodeURIComponent(invitationMessage);
  const whatsappLink = document.querySelector('a[href^="https://wa.me/"]');
  const smsLink = document.querySelector('a[href^="sms:"]');
  const emailLink = document.querySelector('a[href^="mailto:"]');

  if (whatsappLink) {
    whatsappLink.href = `https://wa.me/?text=${encodedMessage}`;
  }
  if (smsLink) {
    smsLink.href = `sms:?&body=${encodedMessage}`;
  }
  if (emailLink) {
    emailLink.href = `mailto:?subject=${encodeURIComponent(invitationTitle)}&body=${encodedMessage}`;
  }

  const copyLinkButton = Array.from(document.querySelectorAll("button")).find((button) =>
    button.textContent.includes("Copy link"),
  );
  const shareButton = Array.from(document.querySelectorAll("button")).find((button) =>
    button.textContent.trim() === "Share",
  );
  const shareStatus = document.createElement("span");
  shareStatus.className = "sr-only";
  shareStatus.setAttribute("role", "status");
  shareStatus.setAttribute("aria-live", "polite");

  if (copyLinkButton) {
    copyLinkButton.after(shareStatus);
    copyLinkButton.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(shareUrl.href);
        shareStatus.textContent = "Invitation link copied.";
      } catch (error) {
        console.error("Could not copy the invitation link.", error);
        shareStatus.textContent =
          "Could not copy the link. Please copy the invitation URL from your browser.";
      }
    });
  }

  if (shareButton) {
    shareButton.addEventListener("click", async () => {
      if (!navigator.share) {
        shareStatus.textContent =
          "Use WhatsApp, SMS, or Email to share this invitation.";
        return;
      }

      try {
        await navigator.share({
          title: invitationTitle,
          text: invitationMessage,
          url: shareUrl.href,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Could not share the invitation.", error);
          shareStatus.textContent = "Could not open the share dialog.";
        }
      }
    });
  }

  const form = document.querySelector(".JvXi-a_rsvp form");
  if (!form) {
    return;
  }

  const nameInput = form.querySelector("#rsvp-name");
  const phoneInput = form.querySelector("#rsvp-phone");
  const messageInput = form.querySelector("#rsvp-message");
  let emailInput = form.querySelector("#rsvp-email");
  const honeypotInput = form.querySelector("#rsvp-website");

  if (nameInput) {
    nameInput.name = "name";
  }

  if (nameInput && !form.querySelector("#rsvp-email")) {
    const emailGroup = document.createElement("div");
    emailGroup.className = "space-y-1.5";

    const emailLabel = document.createElement("label");
    emailLabel.className = "text-sm font-medium";
    emailLabel.htmlFor = "rsvp-email";
    emailLabel.textContent = "Email address *";
    emailLabel.style.color = "#5f250f";

    emailInput = document.createElement("input");
    emailInput.id = "rsvp-email";
    emailInput.name = "email";
    emailInput.type = "email";
    emailInput.required = true;
    emailInput.maxLength = 254;
    emailInput.autocomplete = "email";
    emailInput.placeholder = "Email address";
    emailInput.className = nameInput.className;
    emailInput.style.cssText = nameInput.style.cssText;

    emailGroup.append(emailLabel, emailInput);
    nameInput.parentElement.after(emailGroup);
  }

  if (emailInput) {
    emailInput.name = "email";
    emailInput.type = "email";
    emailInput.required = true;
  }

  if (phoneInput) {
    phoneInput.name = "phone";
    phoneInput.required = false;
    phoneInput.placeholder = "Contact number (optional)";
    const phoneLabel = phoneInput.parentElement.querySelector("label");
    if (phoneLabel) {
      phoneLabel.textContent = "Phone (optional)";
    }
  }

  if (messageInput) {
    messageInput.name = "message";
  }

  const formStatus = document.createElement("p");
  formStatus.className = "mt-3 text-sm";
  formStatus.setAttribute("role", "status");
  formStatus.setAttribute("aria-live", "polite");
  formStatus.style.color = "#5f250f";
  form.append(formStatus);

  const attendanceButtons = Array.from(form.querySelectorAll("button[data-status]"));
  const attendanceInput = document.createElement("input");
  attendanceInput.type = "hidden";
  attendanceInput.name = "attending";
  form.append(attendanceInput);

  attendanceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      attendanceInput.value = button.dataset.status;
      attendanceButtons.forEach((option) => {
        const selected = option === button;
        option.setAttribute("aria-pressed", String(selected));
        option.style.background = selected ? "#ab5626" : "#fbeee2";
        option.style.color = selected ? "#fff6ee" : "#5f250f";
      });
    });
  });

  const submitButton = form.querySelector('button[type="submit"]');
  const whatsappButton = document.createElement("a");
  whatsappButton.className = submitButton ? submitButton.className : "";
  whatsappButton.textContent = "Send via WhatsApp";
  whatsappButton.href = "#";
  whatsappButton.target = "_blank";
  whatsappButton.rel = "noopener noreferrer";
  whatsappButton.style.background = "#25d366";
  whatsappButton.style.color = "#ffffff";
  whatsappButton.style.textDecoration = "none";
  whatsappButton.style.marginTop = "0.5rem";

  if (submitButton) {
    submitButton.after(whatsappButton);
  }

  const getFormData = () => ({
    name: nameInput.value.trim(),
    attending: attendanceInput.value,
    email: emailInput.value.trim(),
    phone: phoneInput.value.trim() || "",
    message: messageInput.value.trim() || "",
  });

  const requireAttendance = () => {
    if (attendanceInput.value) {
      return true;
    }

    formStatus.textContent = "Please choose whether you will attend.";
    attendanceButtons[0]?.focus();
    return false;
  };

  const getAttendanceLabel = (attending) =>
    ({
      YES: "Joyfully accepts",
      MAYBE: "Might attend",
      NO: "Regretfully declines",
    })[attending];

  whatsappButton.addEventListener("click", (event) => {
    if (!form.reportValidity() || !requireAttendance()) {
      event.preventDefault();
      return;
    }

    if (!WHATSAPP_HOST_NUMBER) {
      event.preventDefault();
      formStatus.textContent = "WhatsApp is not configured. Please contact the couple.";
      return;
    }

    const formData = getFormData();
    const text =
      `Hi! Here is my RSVP for Saumya & Archit's Wedding:\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Status:* ${getAttendanceLabel(formData.attending)}\n` +
      `*Email:* ${formData.email}\n` +
      `*Phone:* ${formData.phone || "Not provided"}\n` +
      `*Message:* ${formData.message || "None"}`;

    whatsappButton.href =
      `https://wa.me/${WHATSAPP_HOST_NUMBER}?text=${encodeURIComponent(text)}`;
    formStatus.textContent =
      "WhatsApp will open with your RSVP details. Tap Send in WhatsApp to submit it.";
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!requireAttendance()) {
      return;
    }

    if (honeypotInput && honeypotInput.value.trim()) {
      formStatus.textContent = "We could not process this RSVP. Please try again.";
      return;
    }

    const formData = getFormData();
    submitButton.disabled = true;
    formStatus.textContent = "Sending your RSVP...";

    try {
      const response = await fetch(RSVP_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          website: honeypotInput ? honeypotInput.value.trim() : "",
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result || result.success !== true) {
        throw new Error(
          result && result.error
            ? result.error
            : `RSVP endpoint returned HTTP ${response.status}.`,
        );
      }

      formStatus.textContent = "Thank you! Your RSVP has been recorded.";
    } catch (error) {
      console.error("RSVP failed:", error);
      formStatus.textContent =
        "We could not send your RSVP to the spreadsheet. Please use WhatsApp instead.";
    } finally {
      submitButton.disabled = false;
    }
  });
})();
