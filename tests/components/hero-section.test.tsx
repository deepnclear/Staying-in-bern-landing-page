import { render, screen } from '@testing-library/react'
import { HeroSection } from '@/components/hero-section'
import { describe, it, expect, vi } from 'vitest'

// Mock react-i18next
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}))

// Mock next/image
vi.mock('next/image', () => ({
  default: ({ src, alt, ...props }: any) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={src} alt={alt} {...props} />
  },
}))

// Mock components
vi.mock('@/components/language-switcher', () => ({
  LanguageSwitcher: () => <div data-testid="language-switcher">Language Switcher</div>,
}))

vi.mock('@/components/external-link-button', () => ({
  ExternalLinkButton: ({ children, href, icon, ...props }: any) => (
    <a href={href} {...props}>
      {icon}
      {children}
    </a>
  ),
}))

describe('HeroSection', () => {
  it('renders main heading and subtitle', () => {
    render(<HeroSection />)
    expect(screen.getByText('hero.title')).toBeInTheDocument()
    expect(screen.getByText('hero.subtitle')).toBeInTheDocument()
  })

  it('renders description text', () => {
    render(<HeroSection />)
    expect(screen.getByText('hero.description')).toBeInTheDocument()
  })

  it('renders the Staying in Bern logo', () => {
    render(<HeroSection />)
    const logo = screen.getByAltText('Staying in Bern Logo')
    expect(logo).toBeInTheDocument()
    expect(logo).toHaveAttribute('src', '/logo.svg')
  })

  it('displays language switcher component', () => {
    render(<HeroSection />)
    expect(screen.getByTestId('language-switcher')).toBeInTheDocument()
  })

  it('renders CTA button for locals', () => {
    render(<HeroSection />)
    const localButton = screen.getByText('common.joinAsLocal').closest('a')
    expect(localButton).toBeInTheDocument()
    expect(localButton).toHaveAttribute('href', 'https://form.typeform.com/to/eKoZvDsW')
  })

  it('renders CTA button for volunteers', () => {
    render(<HeroSection />)
    const volunteerButton = screen.getByText('common.joinAsVolunteer').closest('a')
    expect(volunteerButton).toBeInTheDocument()
    expect(volunteerButton).toHaveAttribute('href', 'https://form.typeform.com/to/j4aRQLtS')
  })

  it('displays community statistics', () => {
    render(<HeroSection />)

    // Check for stat numbers
    expect(screen.getByText('500+')).toBeInTheDocument()
    expect(screen.getByText('1000+')).toBeInTheDocument()
    expect(screen.getByText('50+')).toBeInTheDocument()

    // Check for stat descriptions
    expect(screen.getByText('hero.stats.activeMembers')).toBeInTheDocument()
    expect(screen.getByText('hero.stats.connectionsMade')).toBeInTheDocument()
    expect(screen.getByText('hero.stats.eventsMonthly')).toBeInTheDocument()
  })

  it('has proper semantic structure', () => {
    const { container } = render(<HeroSection />)
    const section = container.querySelector('section')
    expect(section).toBeInTheDocument()
  })

  it('applies animation classes to elements', () => {
    const { container } = render(<HeroSection />)
    const animatedElements = container.querySelectorAll('.animate-fade-in-up')
    expect(animatedElements.length).toBeGreaterThan(0)
  })

  it('renders stats in a grid layout', () => {
    const { container } = render(<HeroSection />)
    const statsGrid = container.querySelector('.grid.grid-cols-1.sm\\:grid-cols-3')
    expect(statsGrid).toBeInTheDocument()
  })

  it('has proper container structure', () => {
    const { container } = render(<HeroSection />)
    const containerDiv = container.querySelector('.container.mx-auto')
    expect(containerDiv).toBeInTheDocument()
  })

  it('local CTA button has primary styling', () => {
    render(<HeroSection />)
    const localButton = screen.getByText('common.joinAsLocal').closest('a')
    expect(localButton).toHaveClass('bg-primary')
  })

  it('volunteer CTA button has amber styling', () => {
    render(<HeroSection />)
    const volunteerButton = screen.getByText('common.joinAsVolunteer').closest('a')
    expect(volunteerButton).toHaveClass('bg-amber-700')
  })
})
