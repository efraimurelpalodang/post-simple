'use client'

const ViewUserButton: React.FC<ViewUserButtonProps> = ({userId}) => {
  const handleClickViewUserButton = () => alert(`aku diklik ini adalah userId = ${userId}`)

  return (
    <>
      <button className="ml-auto px-5 py-2 text-sm font-medium text-white bg-blue-600 border border-blue-600 rounded hover:bg-blue-700 hover:border-blue-700" onClick={handleClickViewUserButton}>View User</button>
    </>
  )
}

export default ViewUserButton