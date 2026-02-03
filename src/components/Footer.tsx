import { FaPinterestSquare, FaInstagram, FaFacebookSquare, FaTwitterSquare } from 'react-icons/fa'

const defaultFooter = {
  address: 'Øster Uttrupvej 1',
  cvr: '12345678',
  mail: 'info@plakatshoppen.dk',
}

const socialLinks = [
  { Icon: FaPinterestSquare, label: 'Pinterest' },
  { Icon: FaInstagram, label: 'Instagram' },
  { Icon: FaFacebookSquare, label: 'Facebook' },
  { Icon: FaTwitterSquare, label: 'Twitter' },
] as const

export default function Footer(props?: Partial<typeof defaultFooter>) {
  const { address, cvr, mail } = { ...defaultFooter, ...props }

  return (
    <footer className="mt-12 pt-8 pb-8 px-6 sm:px-8 md:px-10 border-t border-line grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-sm text-label">
      <div className="flex flex-col gap-1">
        <strong className="text-text text-base">WALLYWOOD</strong>
        <span>{address}</span>
      </div>
      <div className="flex flex-col gap-1">
        <span>CVR: {cvr}</span>
        <a href={`mailto:${mail}`} className="text-label hover:text-text transition-colors">
          MAIL: {mail}
        </a>
      </div>
      <nav className="flex items-center gap-4" aria-label="Sociale medier">
        {socialLinks.map(({ Icon, label }) => (
          <a
            key={label}
            href="#"
            className="flex items-center justify-center w-8 h-8 rounded-full bg-input border border-line text-label hover:text-text transition-colors"
            aria-label={label}
          >
            <Icon className="h-4 w-4" />
          </a>
        ))}
      </nav>
    </footer>
  )
}