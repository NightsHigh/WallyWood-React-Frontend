import redCurtain from '../assets/red_curtain.png'

export default function Header() {
  return (
    <figure className="m-0">
      <img
        src={redCurtain}
        alt="Røde teatergardiner"
        className="w-full h-auto object-cover object-center shadow-md"
      />
    </figure>
  )
}