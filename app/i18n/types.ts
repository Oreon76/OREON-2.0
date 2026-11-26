export type Locale = 'en' | 'ru'

export type FoundationSectionCopy = {
  label: string
  title: string
  note: string
}

export type Dictionary = {
  skipToContent: string
  nav: {
    theIndex: string
    foundation: string
    product: string
    flavors: string
    about: string
    science: string
    faq: string
    buy: string
    soon: string
    explore: string
    language: string
    home: string
    primary: string
  }
  hero: {
    flavor: string
    activeFlavor: string
    chooseFlavor: string
    previousFlavor: string
    nextFlavor: string
    badge: string
    sloganLine1: string
    sloganLine2: string
    descriptionLine1: string
    descriptionLine2: string
    watchFilm: string
    benefit1Line1: string
    benefit1Line2: string
    benefit2Line1: string
    benefit2Line2: string
    benefit3Line1: string
    benefit3Line2: string
    character: string
    volume: string
    oreIndex: string
    scroll: string
  }
  foundation: {
    masthead: string
    kicker: string
    kicker2: string
    title: string
    intro: string
    status: string
    statusValue: string
    next: string
    nextValue: string
    microDivider: string
    sections: {
      palette: FoundationSectionCopy
      signatures: FoundationSectionCopy
      typography: FoundationSectionCopy
      grid: FoundationSectionCopy
      components: FoundationSectionCopy
      tones: FoundationSectionCopy
    }
    tone: {
      archive: string
      archiveMeta: string
      archiveTitle: string
      archiveBody: string
      archiveSurface: string
      stage: string
      stageMeta: string
      stageTitle: string
      stageBody: string
      stageSurface: string
    }
    footerLine1: string
    footerLine2: string
  }
  sections: {
    flavors: {
      eyebrow: string
      title: string
      descriptionLine1: string
      descriptionLine2: string
      cta: string
      selected: string
      notes: string
      previous: string
      next: string
      choose: string
    }
    effect: {
      eyebrow: string
      titleLine1: string
      titleLine2: string
      titleLine3: string
      descriptionLine1: string
      descriptionLine2: string
      descriptionLine3: string
      cta: string
      imageAlt: string
      benefitsLabel: string
      benefitEnergy: string
      benefitFocus: string
      benefitClarity: string
      benefitEndurance: string
    }
    science: {
      eyebrow: string
      titleLine1: string
      titleLine2: string
      descriptionLine1: string
      descriptionLine2: string
      cta: string
      imageAlt: string
      caffeine: string
      taurine: string
      vitamins: string
      valuePending: string
      amountPending: string
      compositionPending: string
    }
    scienceBehind: {
      eyebrow: string
      titleLine1: string
      titleLine2: string
      introLine1: string
      introLine2: string
      concept: string
      imageAlt: string
      stages: Array<{
        number: string
        title: string
        body: string
      }>
      resultCaption: string
      resultAlt: string
      finalLine1: string
      finalLine2: string
      tagline: string
      note: string
    }
    newsletter: {
      title: string
      description: string
      fieldLabel: string
      placeholder: string
      submit: string
      loading: string
      success: string
      invalid: string
      unconfigured: string
      error: string
    }
    footer: {
      tagline: string
      explore: string
      house: string
      order: string
      legal: string
      rights: string
      backToTop: string
    }
  }
  notFound: {
    kicker: string
    title: string
    copy: string
    returnHome: string
  }
  meta: {
    home: { title: string; description: string; heading: string }
    foundation: { title: string; description: string }
    notFound: { title: string; description: string }
  }
}
