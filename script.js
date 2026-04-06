document.addEventListener("DOMContentLoaded", function() {
    console.log("Nova Clinic websitesi yüklendi.");

    var forms = document.querySelectorAll("form");
    var allLinks = document.querySelectorAll("a");
    var detailsList = document.querySelectorAll("details");
    var pageTitle = document.title;

    function showWelcomeMessage() {
        console.log("Hoş geldiniz. Şu an açık olan sayfa: " + pageTitle);
    }

    function addCurrentYearToFooter() {
        var footerParagraphs = document.querySelectorAll("footer p");
        var currentYear = new Date().getFullYear();

        footerParagraphs.forEach(function(paragraph) {
            if (paragraph.textContent.includes("©")) {
                paragraph.textContent = "© " + currentYear + " Nova Clinic - Tüm hakları saklıdır.";
            }
        });
    }

    function highlightNavigation() {
        var currentPage = window.location.pathname.split("/").pop();

        allLinks.forEach(function(link) {
            var href = link.getAttribute("href");

            if (href === currentPage) {
                link.style.fontWeight = "bold";
                link.style.textDecoration = "underline";
            }
        });
    }

    function validateEmail(email) {
        var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    }

    function validatePhone(phone) {
        var cleanedPhone = phone.replace(/\D/g, "");
        return cleanedPhone.length >= 10;
    }

    function validateRequiredFields(form) {
        var requiredFields = form.querySelectorAll("[required]");
        var isValid = true;

        requiredFields.forEach(function(field) {
            if (field.type === "checkbox") {
                if (!field.checked) {
                    isValid = false;
                    field.parentElement.style.outline = "2px solid red";
                } else {
                    field.parentElement.style.outline = "none";
                }
            } else {
                if (field.value.trim() === "") {
                    isValid = false;
                    field.style.border = "2px solid red";
                } else {
                    field.style.border = "1px solid #cbd5e1";
                }
            }
        });

        return isValid;
    }

    function validateFormByType(form) {
        var emailInput = form.querySelector('input[type="email"]');
        var phoneInput = form.querySelector('input[type="tel"]');
        var dateInput = form.querySelector('input[type="date"]');
        var timeInput = form.querySelector('input[type="time"]');

        if (emailInput && emailInput.value.trim() !== "") {
            if (!validateEmail(emailInput.value.trim())) {
                alert("Lütfen geçerli bir e-posta adresi giriniz.");
                emailInput.focus();
                emailInput.style.border = "2px solid red";
                return false;
            } else {
                emailInput.style.border = "1px solid #cbd5e1";
            }
        }

        if (phoneInput && phoneInput.value.trim() !== "") {
            if (!validatePhone(phoneInput.value.trim())) {
                alert("Lütfen geçerli bir telefon numarası giriniz.");
                phoneInput.focus();
                phoneInput.style.border = "2px solid red";
                return false;
            } else {
                phoneInput.style.border = "1px solid #cbd5e1";
            }
        }

        if (dateInput && dateInput.value !== "") {
            var today = new Date();
            today.setHours(0, 0, 0, 0);
            var selectedDate = new Date(dateInput.value);

            if (selectedDate < today) {
                alert("Geçmiş bir tarih seçemezsiniz.");
                dateInput.focus();
                dateInput.style.border = "2px solid red";
                return false;
            } else {
                dateInput.style.border = "1px solid #cbd5e1";
            }
        }

        if (timeInput && timeInput.value !== "") {
            var selectedTime = timeInput.value;
            if (selectedTime < "08:00" || selectedTime > "20:00") {
                alert("Lütfen çalışma saatleri arasında bir saat seçiniz. (08:00 - 20:00)");
                timeInput.focus();
                timeInput.style.border = "2px solid red";
                return false;
            } else {
                timeInput.style.border = "1px solid #cbd5e1";
            }
        }

        return true;
    }

    function attachFormEvents() {
        forms.forEach(function(form, index) {
            form.addEventListener("submit", function(event) {
                event.preventDefault();

                var requiredCheck = validateRequiredFields(form);
                var typeCheck = validateFormByType(form);

                if (!requiredCheck) {
                    alert("Lütfen zorunlu alanları doldurunuz.");
                    return;
                }

                if (!typeCheck) {
                    return;
                }

                alert("Form başarıyla gönderildi. En kısa sürede sizinle iletişime geçeceğiz.");
                console.log("Form gönderildi. Form numarası: " + (index + 1));
                form.reset();
            });
        });
    }

    function countSections() {
        var sectionCount = document.querySelectorAll("section").length;
        console.log("Bu sayfada toplam bölüm sayısı: " + sectionCount);
    }

    function countArticles() {
        var articleCount = document.querySelectorAll("article").length;
        console.log("Bu sayfada toplam article sayısı: " + articleCount);
    }

    function addSmoothScrollToLinks() {
        allLinks.forEach(function(link) {
            link.addEventListener("click", function(event) {
                var href = link.getAttribute("href");

                if (href && href.startsWith("#")) {
                    event.preventDefault();
                    var targetElement = document.querySelector(href);

                    if (targetElement) {
                        targetElement.scrollIntoView({
                            behavior: "smooth"
                        });
                    }
                }
            });
        });
    }

    function setupFAQDetails() {
        detailsList.forEach(function(detail) {
            detail.addEventListener("toggle", function() {
                if (detail.open) {
                    console.log("Açılan soru: " + detail.querySelector("summary").textContent);
                }
            });
        });
    }

    function showPageInformation() {
        var titleElement = document.querySelector("h1");
        if (titleElement) {
            console.log("Ana başlık: " + titleElement.textContent);
        }
    }

    function setMinDateForAppointment() {
        var dateInputs = document.querySelectorAll('input[type="date"]');
        var today = new Date();
        var year = today.getFullYear();
        var month = String(today.getMonth() + 1).padStart(2, "0");
        var day = String(today.getDate()).padStart(2, "0");
        var minDate = year + "-" + month + "-" + day;

        dateInputs.forEach(function(input) {
            input.setAttribute("min", minDate);
        });
    }

    function autoFillSubjectByCategory() {
        var categorySelect = document.getElementById("kategori");
        var subjectInput = document.getElementById("konu");

        if (categorySelect && subjectInput) {
            categorySelect.addEventListener("change", function() {
                if (categorySelect.value === "genel-bilgi") {
                    subjectInput.value = "Genel bilgi talebi";
                } else if (categorySelect.value === "randevu-destegi") {
                    subjectInput.value = "Randevu desteği talebi";
                } else if (categorySelect.value === "hizmet-bilgisi") {
                    subjectInput.value = "Hizmet bilgisi talebi";
                } else if (categorySelect.value === "teknik-destek") {
                    subjectInput.value = "Teknik destek talebi";
                } else if (categorySelect.value === "sikayet-oneri") {
                    subjectInput.value = "Şikayet veya öneri";
                } else if (categorySelect.value === "is-birligi") {
                    subjectInput.value = "İş birliği talebi";
                }
            });
        }
    }

    function showSelectedServiceMessage() {
        var serviceSelect = document.getElementById("hizmet");

        if (serviceSelect) {
            serviceSelect.addEventListener("change", function() {
                if (serviceSelect.value !== "") {
                    console.log("Seçilen hizmet: " + serviceSelect.options[serviceSelect.selectedIndex].text);
                }
            });
        }
    }

    function showSelectedDoctorMessage() {
        var doctorSelect = document.getElementById("uzman");

        if (doctorSelect) {
            doctorSelect.addEventListener("change", function() {
                if (doctorSelect.value !== "") {
                    console.log("Seçilen uzman: " + doctorSelect.options[doctorSelect.selectedIndex].text);
                }
            });
        }
    }

    function addInputListeners() {
        var textInputs = document.querySelectorAll("input, textarea, select");

        textInputs.forEach(function(input) {
            input.addEventListener("focus", function() {
                input.style.outline = "2px solid #2563eb";
            });

            input.addEventListener("blur", function() {
                input.style.outline = "none";
            });
        });
    }

    function showFormCount() {
        console.log("Toplam form sayısı: " + forms.length);
    }

    function createBackToTopButton() {
        var button = document.createElement("button");
        button.textContent = "Yukarı Çık";
        button.id = "backToTopButton";
        button.style.position = "fixed";
        button.style.right = "20px";
        button.style.bottom = "20px";
        button.style.padding = "10px 15px";
        button.style.display = "none";
        button.style.zIndex = "999";
        button.style.cursor = "pointer";
        button.style.borderRadius = "6px";
        button.style.border = "none";
        button.style.backgroundColor = "#2563eb";
        button.style.color = "white";

        document.body.appendChild(button);

        window.addEventListener("scroll", function() {
            if (window.scrollY > 300) {
                button.style.display = "block";
            } else {
                button.style.display = "none";
            }
        });

        button.addEventListener("click", function() {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    function detectPageType() {
        var path = window.location.pathname;
        console.log("Aktif sayfa yolu: " + path);
    }

    showWelcomeMessage();
    addCurrentYearToFooter();
    highlightNavigation();
    attachFormEvents();
    countSections();
    countArticles();
    addSmoothScrollToLinks();
    setupFAQDetails();
    showPageInformation();
    setMinDateForAppointment();
    autoFillSubjectByCategory();
    showSelectedServiceMessage();
    showSelectedDoctorMessage();
    addInputListeners();
    showFormCount();
    createBackToTopButton();
    detectPageType();
})