(() => {
  const invitationConfig = window.WEDDING_INVITATION_CONFIG || {};
  const SCRIPT_URL = invitationConfig.scriptUrl || "";
  const WHATSAPP_HOST_NUMBER = invitationConfig.whatsappNumber || "";
  const weddingTime = new Date("2027-01-26T08:00:00+05:30").getTime();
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
  const isLocalHost = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  const shareUrl = new URL(
    isLocalHost && canonicalLink ? canonicalLink.href : window.location.href,
  );
  shareUrl.search = "";
  shareUrl.hash = "";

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

    if (!SCRIPT_URL) {
      formStatus.textContent =
        "Online RSVPs are not configured. Please use WhatsApp or contact the couple.";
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
      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(formData),
      });

      if (response.type === "opaque") {
        formStatus.textContent =
          "Your RSVP request was sent, but this browser cannot confirm it was recorded. Please contact the couple if you do not receive a reply.";
        return;
      }

      if (!response.ok) {
        throw new Error(`RSVP endpoint returned HTTP ${response.status}.`);
      }

      const result = await response.json();
      if (result.success !== true) {
        throw new Error(result.error || "The RSVP endpoint did not confirm the submission.");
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
