import OmOsImage from '../../assets/OmOs.jpg' 

export default function OmOs() {
  return (
    <>
      <article className="px-6 sm:px-8 lg:px-10 py-8">
        <h1 className="text-2xl font-bold text-text mb-6">Om os</h1>
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-10">
          <div className="flex-1 space-y-4 text-gray-700">
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam officiis atque cumque nisi est libero nostrum, iste excepturi sunt, maxime fugit unde explicabo repellat accusamus ea possimus quam magni? Animi.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Impedit tempora cumque corrupti modi inventore quis, velit expedita animi assumenda, tempore saepe tenetur officiis debitis. Vitae aliquam cumque doloribus! Cupiditate, nesciunt.
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Reprehenderit accusantium possimus nostrum itaque sit amet, placeat autem vel fugit porro recusandae quibusdam vitae beatae ratione mollitia officiis eius temporibus atque!
            </p>
          </div>
          <figure className="flex-shrink-0 lg:w-80 m-0">
            <img src={OmOsImage} alt="Wallywood" className="w-full h-auto object-cover rounded" />
          </figure>
        </div>
      </article>
    </>
  )
}
