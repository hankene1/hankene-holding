// Animation au scroll
document.addEventListener('DOMContentLoaded', () => {
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('show'); }
    });
  }, { threshold: .15 });
  reveals.forEach(r => obs.observe(r));

  // Menu mobile
  const burger = document.querySelector('.burger');
  const navMenu = document.getElementById('navMenu');
  if (burger && navMenu) {
    burger.addEventListener('click', () => navMenu.classList.toggle('open'));
    document.querySelectorAll('#navMenu a').forEach(a => {
      a.addEventListener('click', () => navMenu.classList.remove('open'));
    });
  }

  // Bloc modifiable multi-onglets
  const logoUrlInput = document.getElementById('logoUrlInput');
  const logoTextInput = document.getElementById('logoTextInput');
  const logoFileInput = document.getElementById('logoFileInput');
  const logoPreview = document.getElementById('logoPreview');
  const heroTaglineInput = document.getElementById('heroTaglineInput');
  const heroTitleInput = document.getElementById('heroTitleInput');
  const heroSubtitleInput = document.getElementById('heroSubtitleInput');
  const ctaPrimaryInput = document.getElementById('ctaPrimaryInput');
  const ctaSecondaryInput = document.getElementById('ctaSecondaryInput');
  const visionTitleInput = document.getElementById('visionTitleInput');
  const visionTextInput = document.getElementById('visionTextInput');
  const promoTitleInput = document.getElementById('promoTitleInput');
  const promoTextInput = document.getElementById('promoTextInput');
  const quoteTextInput = document.getElementById('quoteTextInput');
  const contactTitleInput = document.getElementById('contactTitleInput');
  const contactEmailInput = document.getElementById('contactEmailInput');
  const contactPhoneInput = document.getElementById('contactPhoneInput');
  const contactAddressInput = document.getElementById('contactAddressInput');
  const whatsappLinkInput = document.getElementById('whatsappLinkInput');
  const filialeSectionTitleInput = document.getElementById('filialeSectionTitleInput');
  const filialeSectionTextInput = document.getElementById('filialeSectionTextInput');
  const agriTitleInput = document.getElementById('agriTitleInput');
  const agriTextInput = document.getElementById('agriTextInput');
  const farmTitleInput = document.getElementById('farmTitleInput');
  const farmTextInput = document.getElementById('farmTextInput');
  const hairTitleInput = document.getElementById('hairTitleInput');
  const hairTextInput = document.getElementById('hairTextInput');
  const spiceTitleInput = document.getElementById('spiceTitleInput');
  const spiceTextInput = document.getElementById('spiceTextInput');
  const feedTitleInput = document.getElementById('feedTitleInput');
  const feedTextInput = document.getElementById('feedTextInput');
  const freshTitleInput = document.getElementById('freshTitleInput');
  const freshTextInput = document.getElementById('freshTextInput');
  const previewHeroTitle = document.getElementById('previewHeroTitle');
  const previewHeroSubtitle = document.getElementById('previewHeroSubtitle');
  const previewPromoTitle = document.getElementById('previewPromoTitle');
  const previewPromoText = document.getElementById('previewPromoText');
  const previewVisionTitle = document.getElementById('previewVisionTitle');
  const previewVisionText = document.getElementById('previewVisionText');
  const previewContactEmail = document.getElementById('previewContactEmail');
  const previewContactPhone = document.getElementById('previewContactPhone');
  const previewContactAddress = document.getElementById('previewContactAddress');
  const siteLogo = document.getElementById('siteLogo');
  const heroTagline = document.getElementById('heroTagline');
  const heroMainTitle = document.getElementById('heroMainTitle');
  const heroSubTitle = document.getElementById('heroSubTitle');
  const heroPrimaryCta = document.getElementById('heroPrimaryCta');
  const heroSecondaryCta = document.getElementById('heroSecondaryCta');
  const visionSectionTitle = document.getElementById('visionSectionTitle');
  const visionDescription = document.getElementById('visionDescription');
  const quoteText = document.getElementById('quoteText');
  const contactSectionTitle = document.getElementById('contactSectionTitle');
  const contactEmail = document.getElementById('contactEmail');
  const contactPhone = document.getElementById('contactPhone');
  const contactAddress = document.getElementById('contactAddress');
  const whatsappLink = document.getElementById('whatsappLink');
  const filialeSectionTitle = document.getElementById('filialeSectionTitle');
  const filialeSectionText = document.getElementById('filialeSectionText');
  const agriCardTitle = document.getElementById('agriCardTitle');
  const agriCardText = document.getElementById('agriCardText');
  const agriCardLink = document.getElementById('agriCardLink');
  const farmCardTitle = document.getElementById('farmCardTitle');
  const farmCardText = document.getElementById('farmCardText');
  const farmCardLink = document.getElementById('farmCardLink');
  const hairCardTitle = document.getElementById('hairCardTitle');
  const hairCardText = document.getElementById('hairCardText');
  const hairCardLink = document.getElementById('hairCardLink');
  const spiceCardTitle = document.getElementById('spiceCardTitle');
  const spiceCardText = document.getElementById('spiceCardText');
  const spiceCardLink = document.getElementById('spiceCardLink');
  const feedCardTitle = document.getElementById('feedCardTitle');
  const feedCardText = document.getElementById('feedCardText');
  const feedCardLink = document.getElementById('feedCardLink');
  const freshCardTitle = document.getElementById('freshCardTitle');
  const freshCardText = document.getElementById('freshCardText');
  const freshCardLink = document.getElementById('freshCardLink');
  const saveButton = document.getElementById('saveEditable');
  const resetButton = document.getElementById('resetEditable');
  const storageKey = 'hankene-editable-content-v2';
  const defaultData = {
    logoUrl: '',
    logoText: 'HH',
    heroTagline: 'Groupe Familial Agro-Industriel • Casamance, Sénégal',
    heroTitle: 'Bâtir un héritage durable pour la Casamance',
    heroSubtitle: 'Votre message principal apparaîtra ici.',
    ctaPrimary: 'Découvrir nos filiales',
    ctaSecondary: 'Nous contacter',
    visionTitle: 'Notre Vision',
    visionText: 'Votre texte de vision apparaîtra ici.',
    promoTitle: 'Notre promesse',
    promoText: 'Modifiez ce texte pour afficher ce que vous souhaitez sur votre page d’accueil.',
    quoteText: '« Aujourd’hui, nous construisons un groupe local, solide et durable pour les générations futures. »',
    contactTitle: 'Contactez HANKENE HOLDING',
    contactEmail: 'hankenedieme@gmail.com',
    contactPhone: '+221 77 245 75 96 / +221 77 622 03 07',
    contactAddress: 'Kharyalla, Kafountine, Bignona, Ziguinchor, Sénégal',
    whatsappLink: 'https://wa.me/221772457596',
    filialeSectionTitle: 'Les Six Filiales du Groupe',
    filialeSectionText: 'Cliquez sur chaque filiale pour découvrir son activité en détail.',
    agriTitle: 'Hankene Agri',
    agriText: 'Services de labour mécanisé, culture de céréales et d’oléagineux, location de matériel agricole.',
    farmTitle: 'Hankene Farm',
    farmText: 'Élevage de vaches laitières améliorées, production de lait, insémination artificielle.',
    hairTitle: 'Hankene Hair',
    hairText: 'Fabrication de produits capillaires naturels à base de karité et huile de coco.',
    spiceTitle: 'Hankene Spice',
    spiceText: 'Conditionnement d’épices locales, mélanges signature, distribution et export.',
    feedTitle: 'Hankene Feed',
    feedText: 'Fabrication d’aliments granulés et concentrés, valorisation des sous-produits agricoles.',
    freshTitle: 'Hankene Fresh',
    freshText: 'Transformation de fruits locaux en jus, distribution vers écoles, hôtels, export.'
  };

  const buildDataFromForm = () => ({
    logoUrl: logoUrlInput?.value?.trim() || defaultData.logoUrl,
    logoText: logoTextInput?.value?.trim() || defaultData.logoText,
    heroTagline: heroTaglineInput?.value?.trim() || defaultData.heroTagline,
    heroTitle: heroTitleInput?.value?.trim() || defaultData.heroTitle,
    heroSubtitle: heroSubtitleInput?.value?.trim() || defaultData.heroSubtitle,
    ctaPrimary: ctaPrimaryInput?.value?.trim() || defaultData.ctaPrimary,
    ctaSecondary: ctaSecondaryInput?.value?.trim() || defaultData.ctaSecondary,
    visionTitle: visionTitleInput?.value?.trim() || defaultData.visionTitle,
    visionText: visionTextInput?.value?.trim() || defaultData.visionText,
    promoTitle: promoTitleInput?.value?.trim() || defaultData.promoTitle,
    promoText: promoTextInput?.value?.trim() || defaultData.promoText,
    quoteText: quoteTextInput?.value?.trim() || defaultData.quoteText,
    contactTitle: contactTitleInput?.value?.trim() || defaultData.contactTitle,
    contactEmail: contactEmailInput?.value?.trim() || defaultData.contactEmail,
    contactPhone: contactPhoneInput?.value?.trim() || defaultData.contactPhone,
    contactAddress: contactAddressInput?.value?.trim() || defaultData.contactAddress,
    whatsappLink: whatsappLinkInput?.value?.trim() || defaultData.whatsappLink,
    filialeSectionTitle: filialeSectionTitleInput?.value?.trim() || defaultData.filialeSectionTitle,
    filialeSectionText: filialeSectionTextInput?.value?.trim() || defaultData.filialeSectionText,
    agriTitle: agriTitleInput?.value?.trim() || defaultData.agriTitle,
    agriText: agriTextInput?.value?.trim() || defaultData.agriText,
    farmTitle: farmTitleInput?.value?.trim() || defaultData.farmTitle,
    farmText: farmTextInput?.value?.trim() || defaultData.farmText,
    hairTitle: hairTitleInput?.value?.trim() || defaultData.hairTitle,
    hairText: hairTextInput?.value?.trim() || defaultData.hairText,
    spiceTitle: spiceTitleInput?.value?.trim() || defaultData.spiceTitle,
    spiceText: spiceTextInput?.value?.trim() || defaultData.spiceText,
    feedTitle: feedTitleInput?.value?.trim() || defaultData.feedTitle,
    feedText: feedTextInput?.value?.trim() || defaultData.feedText,
    freshTitle: freshTitleInput?.value?.trim() || defaultData.freshTitle,
    freshText: freshTextInput?.value?.trim() || defaultData.freshText
  });

  const applyEditableContent = (data) => {
    const safeData = { ...defaultData, ...data };
    if (siteLogo) {
      if (safeData.logoUrl) {
        siteLogo.innerHTML = `<img src="${safeData.logoUrl}" alt="Logo HANKENE HOLDING" class="logo-image">`;
      } else {
        siteLogo.textContent = safeData.logoText || defaultData.logoText;
        siteLogo.classList.remove('logo-image-wrapper');
      }
    }
    if (logoPreview) {
      if (safeData.logoUrl) {
        logoPreview.innerHTML = `<img src="${safeData.logoUrl}" alt="Aperçu du logo">`;
      } else {
        logoPreview.textContent = 'Aucun logo sélectionné';
      }
    }
    if (previewHeroTitle) previewHeroTitle.textContent = safeData.heroTitle;
    if (previewHeroSubtitle) previewHeroSubtitle.textContent = safeData.heroSubtitle;
    if (previewPromoTitle) previewPromoTitle.textContent = safeData.promoTitle;
    if (previewPromoText) previewPromoText.textContent = safeData.promoText;
    if (previewVisionTitle) previewVisionTitle.textContent = safeData.visionTitle;
    if (previewVisionText) previewVisionText.textContent = safeData.visionText;
    if (previewContactEmail) previewContactEmail.textContent = safeData.contactEmail;
    if (previewContactPhone) previewContactPhone.textContent = safeData.contactPhone;
    if (previewContactAddress) previewContactAddress.textContent = safeData.contactAddress;
    if (heroTagline) heroTagline.textContent = safeData.heroTagline;
    if (heroMainTitle) heroMainTitle.innerHTML = `${safeData.heroTitle.replace(/\n/g, '<br>')}`;
    if (heroSubTitle) heroSubTitle.textContent = safeData.heroSubtitle;
    if (heroPrimaryCta) heroPrimaryCta.textContent = safeData.ctaPrimary;
    if (heroSecondaryCta) heroSecondaryCta.textContent = safeData.ctaSecondary;
    if (visionSectionTitle) visionSectionTitle.textContent = safeData.visionTitle;
    if (visionDescription) visionDescription.innerHTML = `${safeData.visionText.replace(/\n/g, '<br>')}`;
    if (quoteText) quoteText.textContent = safeData.quoteText;
    if (contactSectionTitle) contactSectionTitle.textContent = safeData.contactTitle;
    if (contactEmail) contactEmail.textContent = safeData.contactEmail;
    if (contactPhone) contactPhone.innerHTML = safeData.contactPhone.replace(/\n/g, '<br>');
    if (contactAddress) contactAddress.innerHTML = safeData.contactAddress.replace(/\n/g, '<br>');
    if (whatsappLink) whatsappLink.href = safeData.whatsappLink;
    if (filialeSectionTitle) filialeSectionTitle.textContent = safeData.filialeSectionTitle;
    if (filialeSectionText) filialeSectionText.textContent = safeData.filialeSectionText;
    if (agriCardTitle) agriCardTitle.textContent = safeData.agriTitle;
    if (agriCardText) agriCardText.textContent = safeData.agriText;
    if (agriCardLink) agriCardLink.textContent = `Découvrir →`;
    if (farmCardTitle) farmCardTitle.textContent = safeData.farmTitle;
    if (farmCardText) farmCardText.textContent = safeData.farmText;
    if (farmCardLink) farmCardLink.textContent = `Découvrir →`;
    if (hairCardTitle) hairCardTitle.textContent = safeData.hairTitle;
    if (hairCardText) hairCardText.textContent = safeData.hairText;
    if (hairCardLink) hairCardLink.textContent = `Découvrir →`;
    if (spiceCardTitle) spiceCardTitle.textContent = safeData.spiceTitle;
    if (spiceCardText) spiceCardText.textContent = safeData.spiceText;
    if (spiceCardLink) spiceCardLink.textContent = `Découvrir →`;
    if (feedCardTitle) feedCardTitle.textContent = safeData.feedTitle;
    if (feedCardText) feedCardText.textContent = safeData.feedText;
    if (feedCardLink) feedCardLink.textContent = `Découvrir →`;
    if (freshCardTitle) freshCardTitle.textContent = safeData.freshTitle;
    if (freshCardText) freshCardText.textContent = safeData.freshText;
    if (freshCardLink) freshCardLink.textContent = `Découvrir →`;

    if (logoUrlInput) logoUrlInput.value = safeData.logoUrl;
    if (logoTextInput) logoTextInput.value = safeData.logoText;
    if (heroTaglineInput) heroTaglineInput.value = safeData.heroTagline;
    if (heroTitleInput) heroTitleInput.value = safeData.heroTitle;
    if (heroSubtitleInput) heroSubtitleInput.value = safeData.heroSubtitle;
    if (ctaPrimaryInput) ctaPrimaryInput.value = safeData.ctaPrimary;
    if (ctaSecondaryInput) ctaSecondaryInput.value = safeData.ctaSecondary;
    if (visionTitleInput) visionTitleInput.value = safeData.visionTitle;
    if (visionTextInput) visionTextInput.value = safeData.visionText;
    if (promoTitleInput) promoTitleInput.value = safeData.promoTitle;
    if (promoTextInput) promoTextInput.value = safeData.promoText;
    if (quoteTextInput) quoteTextInput.value = safeData.quoteText;
    if (contactTitleInput) contactTitleInput.value = safeData.contactTitle;
    if (contactEmailInput) contactEmailInput.value = safeData.contactEmail;
    if (contactPhoneInput) contactPhoneInput.value = safeData.contactPhone;
    if (contactAddressInput) contactAddressInput.value = safeData.contactAddress;
    if (whatsappLinkInput) whatsappLinkInput.value = safeData.whatsappLink;
    if (filialeSectionTitleInput) filialeSectionTitleInput.value = safeData.filialeSectionTitle;
    if (filialeSectionTextInput) filialeSectionTextInput.value = safeData.filialeSectionText;
    if (agriTitleInput) agriTitleInput.value = safeData.agriTitle;
    if (agriTextInput) agriTextInput.value = safeData.agriText;
    if (farmTitleInput) farmTitleInput.value = safeData.farmTitle;
    if (farmTextInput) farmTextInput.value = safeData.farmText;
    if (hairTitleInput) hairTitleInput.value = safeData.hairTitle;
    if (hairTextInput) hairTextInput.value = safeData.hairText;
    if (spiceTitleInput) spiceTitleInput.value = safeData.spiceTitle;
    if (spiceTextInput) spiceTextInput.value = safeData.spiceText;
    if (feedTitleInput) feedTitleInput.value = safeData.feedTitle;
    if (feedTextInput) feedTextInput.value = safeData.feedText;
    if (freshTitleInput) freshTitleInput.value = safeData.freshTitle;
    if (freshTextInput) freshTextInput.value = safeData.freshText;
  };

  const loadEditableContent = () => {
    const saved = localStorage.getItem(storageKey);
    if (!saved) {
      applyEditableContent(defaultData);
      return;
    }
    try {
      const parsed = JSON.parse(saved);
      applyEditableContent({ ...defaultData, ...parsed });
    } catch (error) {
      applyEditableContent(defaultData);
    }
  };

  const persistEditableContent = (data) => {
    localStorage.setItem(storageKey, JSON.stringify(data));
    applyEditableContent(data);
  };

  const saveEditableContent = () => {
    const data = buildDataFromForm();
    persistEditableContent(data);
    if (saveButton) {
      const originalText = saveButton.textContent;
      saveButton.textContent = 'Enregistré !';
      saveButton.disabled = true;
      window.setTimeout(() => {
        saveButton.textContent = originalText;
        saveButton.disabled = false;
      }, 1200);
    }
  };

  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const target = button.getAttribute('data-tab');
      tabButtons.forEach((btn) => btn.classList.toggle('active', btn === button));
      tabPanels.forEach((panel) => panel.classList.toggle('active', panel.getAttribute('data-panel') === target));
    });
  });

  const editableInputs = document.querySelectorAll('.dashboard-form input, .dashboard-form textarea');
  editableInputs.forEach((input) => {
    input.addEventListener('input', () => {
      const data = buildDataFromForm();
      persistEditableContent(data);
    });
  });

  if (logoFileInput) {
    logoFileInput.addEventListener('change', (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        if (typeof dataUrl === 'string') {
          if (logoUrlInput) logoUrlInput.value = dataUrl;
          const data = { ...buildDataFromForm(), logoUrl: dataUrl };
          persistEditableContent(data);
        }
      };
      reader.readAsDataURL(file);
    });
  }

  if (saveButton) {
    loadEditableContent();
    saveButton.addEventListener('click', saveEditableContent);
    resetButton?.addEventListener('click', () => {
      applyEditableContent(defaultData);
      localStorage.removeItem(storageKey);
    });
  }

  // Formulaire de contact
  const form = document.getElementById('contactForm');
  if (form) {
    const status = document.createElement('div');
    status.className = 'form-status';
    status.setAttribute('aria-live', 'polite');
    form.appendChild(status);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('input[name="name"]');
      const email = form.querySelector('input[name="email"]');
      const message = form.querySelector('textarea[name="message"]');
      const subject = form.querySelector('select[name="subject"]');

      if (!name || !email || !message) {
        status.textContent = 'Veuillez remplir les champs obligatoires.';
        status.style.color = '#b91c1c';
        return;
      }

      const nameValue = (name.value || '').trim();
      const emailValue = (email.value || '').trim();
      const messageValue = (message.value || '').trim();
      const subjectValue = subject?.value || 'Général';

      if (!nameValue || !emailValue || !messageValue) {
        status.textContent = 'Veuillez remplir les champs obligatoires.';
        status.style.color = '#b91c1c';
        return;
      }

      const mailtoLink = `mailto:hankenedieme@gmail.com?subject=${encodeURIComponent(`Demande via site - ${subjectValue}`)}&body=${encodeURIComponent(`Nom: ${nameValue}\nEmail: ${emailValue}\nSujet: ${subjectValue}\n\nMessage:\n${messageValue}`)}`;

      window.location.href = mailtoLink;
      status.textContent = 'Votre messagerie est en cours d’ouverture pour envoyer votre demande.';
      status.style.color = '#2e7d32';
      form.reset();
    });
  }
});