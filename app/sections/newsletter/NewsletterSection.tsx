import { useRef, useState, type FormEvent } from 'react'
import { ArrowIcon } from '@/components/primitives/ArrowIcon'
import { Button } from '@/components/primitives/Button'
import { Container } from '@/components/primitives/Container'
import { Text } from '@/components/primitives/Text'
import { useFlavor } from '@/features/flavor'
import { subscribeToNewsletter } from '@/features/newsletter'
import { usePointerParallax, useScrollReveal } from '@/features/motion'
import { useDictionary } from '@/i18n'
import { cn } from '@/lib/cn'
import { assetUrl } from '@/lib/assetUrl'
import { CheckIcon, EnvelopeIcon } from './icons'
import styles from './NewsletterSection.module.css'

type FormStatus = 'idle' | 'loading' | 'success' | 'error' | 'unconfigured'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_LOADING_TIME = 450

export function NewsletterSection() {
  const t = useDictionary()
  const copy = t.sections.newsletter
  const { activeFlavor } = useFlavor()
  const sectionRef = useScrollReveal<HTMLElement>()
  const mediaRef = usePointerParallax<HTMLDivElement>(8)
  const inputRef = useRef<HTMLInputElement>(null)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<FormStatus>('idle')
  const [validationError, setValidationError] = useState<string | null>(null)

  const isLoading = status === 'loading'
  const message =
    validationError ??
    (status === 'unconfigured'
      ? copy.unconfigured
      : status === 'error'
        ? copy.error
        : null)

  function handleChange(value: string) {
    setEmail(value)
    if (validationError) setValidationError(null)
    if (status === 'error' || status === 'unconfigured') setStatus('idle')
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isLoading) return

    const value = email.trim()

    if (!EMAIL_PATTERN.test(value)) {
      setValidationError(copy.invalid)
      setStatus('idle')
      inputRef.current?.focus()
      return
    }

    setValidationError(null)
    setStatus('loading')

    const [result] = await Promise.all([
      subscribeToNewsletter(value),
      new Promise<void>((resolve) => {
        window.setTimeout(resolve, MIN_LOADING_TIME)
      }),
    ])

    if (result.ok) {
      setEmail('')
      setStatus('success')
      return
    }

    setStatus(result.reason === 'unconfigured' ? 'unconfigured' : 'error')
  }

  return (
    <section
      ref={sectionRef}
      id="newsletter"
      className={styles.section}
      data-tone="stage"
      data-flavor={activeFlavor.id}
      aria-labelledby="newsletter-title"
    >
      <Container>
        <div className={styles.panel} data-reveal>
          <div className={styles.media} aria-hidden="true">
            <div ref={mediaRef} className={styles.mediaInner}>
              <img
                src={assetUrl('/media/newsletter/rocks-1280.webp')}
                srcSet={`${assetUrl('/media/newsletter/rocks-1280.webp')} 1280w, ${assetUrl('/media/newsletter/rocks-1920.webp')} 1920w`}
                sizes="(min-width: 900px) 60vw, 100vw"
                alt=""
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          <span className={styles.scrim} aria-hidden="true" />
          <span className={styles.glow} aria-hidden="true" />

          <div className={styles.content}>
            <h2 id="newsletter-title" className={styles.title}>
              {copy.title}
            </h2>

            <Text variant="bodyLarge" tone="muted" className={styles.description}>
              {copy.description}
            </Text>

            {status === 'success' ? (
              <div className={styles.success} role="status" aria-live="polite">
                <span className={styles.successIcon}>
                  <CheckIcon />
                </span>
                <span className={styles.successText}>{copy.success}</span>
              </div>
            ) : (
              <form
                className={styles.form}
                onSubmit={handleSubmit}
                noValidate
                aria-busy={isLoading || undefined}
              >
                <div
                  className={cn(
                    styles.formBar,
                    validationError && styles.formBarError,
                    isLoading && styles.formBarLoading,
                  )}
                >
                  <span className={styles.fieldIcon}>
                    <EnvelopeIcon />
                  </span>

                  <label htmlFor="newsletter-email" className={styles.srOnly}>
                    {copy.fieldLabel}
                  </label>

                  <input
                    ref={inputRef}
                    id="newsletter-email"
                    className={styles.input}
                    type="email"
                    name="email"
                    value={email}
                    onChange={(event) => handleChange(event.target.value)}
                    placeholder={copy.placeholder}
                    autoComplete="email"
                    autoCapitalize="none"
                    inputMode="email"
                    spellCheck={false}
                    required
                    disabled={isLoading}
                    aria-invalid={Boolean(validationError)}
                    aria-describedby={message ? 'newsletter-status' : undefined}
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    loading={isLoading}
                    className={styles.submit}
                  >
                    {isLoading ? (
                      <span className={styles.submitLabel}>{copy.loading}</span>
                    ) : (
                      <span className={styles.submitLabel}>
                        {copy.submit}
                        <ArrowIcon />
                      </span>
                    )}
                  </Button>
                </div>

                <p
                  id="newsletter-status"
                  className={cn(
                    styles.status,
                    validationError && styles.statusError,
                    status === 'error' && styles.statusError,
                    status === 'unconfigured' && styles.statusInfo,
                  )}
                  role="status"
                  aria-live="polite"
                >
                  {message}
                </p>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  )
}
