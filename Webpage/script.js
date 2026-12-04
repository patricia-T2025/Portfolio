document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".Me-header h1, .dfot-header h1, .Connect-card h2").forEach((title) => {
        title.style.color = "#8d684d";
    });

    const feedbackForm = document.querySelector("#feedback-form");
    if (!feedbackForm) {
        return;
    }

    const feedbackStatus = document.querySelector("#feedback-status");
    const submitButton = feedbackForm.querySelector('button[type="submit"]');
    const emailJsConfig = {
        publicKey: "uIU6FxA84jthBsou6",
        serviceId: "service_feedback378954",
        templateId: "template_6kx7n3p"
    };
    let emailJsInitialized = false;

    feedbackForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        if (Object.values(emailJsConfig).some((value) => value.startsWith("YOUR_"))) {
            feedbackStatus.textContent = "Problem reporting is not configured yet. The website owner needs to add the EmailJS public key, service ID, and template ID.";
            feedbackStatus.dataset.state = "error";
            return;
        }

        if (!window.emailjs) {
            feedbackStatus.textContent = "The feedback service could not load. Check your internet connection and try again.";
            feedbackStatus.dataset.state = "error";
            return;
        }

        submitButton.disabled = true;
        feedbackStatus.textContent = "Sending your feedback…";
        feedbackStatus.dataset.state = "pending";

        try {
            if (!emailJsInitialized) {
                window.emailjs.init({ publicKey: emailJsConfig.publicKey });
                emailJsInitialized = true;
            }

            await window.emailjs.sendForm(
                emailJsConfig.serviceId,
                emailJsConfig.templateId,
                feedbackForm
            );
            feedbackForm.reset();
            feedbackStatus.textContent = "Thanks! Your feedback has been sent.";
            feedbackStatus.dataset.state = "success";
        } catch (error) {
            console.error("EmailJS feedback submission failed.", error);
            let errorDetails = error instanceof Error ? error.message : "";
            if (!errorDetails && error && typeof error === "object") {
                errorDetails = error.text || error.message || "";
            }
            feedbackStatus.textContent = errorDetails
                ? `Your report could not be sent: ${errorDetails}`
                : "Your report could not be sent. Check the browser console for the EmailJS error.";
            feedbackStatus.dataset.state = "error";
        } finally {
            submitButton.disabled = false;
        }
    });
});
