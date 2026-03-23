const ComentCard = ({coment}: any) => {
  return (
    <div className="grid grid-cols-1 gap-4 p-4 border rounded-lg bg-white shadow-lg max-w-85">
      <div className="relative flex gap-4">
          <img src="https://icons.iconarchive.com/icons/diversity-avatars/avatars/256/charlie-chaplin-icon.png" className="relative rounded-lg -top-8 -mb-4 bg-white border h-20 w-20" alt="" loading="lazy"/>
          <div className="flex flex-col w-full overflow-hidden">
              <div className="flex flex-row justify-between">
                  <p className="relative text-xl whitespace-nowrap truncate overflow-hidden">{coment.title}</p>
                  <a className="text-gray-500 text-xl" href="#"><i className="fa-solid fa-trash"></i></a>
              </div>
              <p className="text-gray-400 text-sm">20 April 2022, at 14:88 PM</p>
          </div>
      </div>
      <p className="-mt-4 text-gray-500">{coment.body}</p>
    </div>
  )
}

export default ComentCard