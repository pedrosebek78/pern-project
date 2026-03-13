const user = {
    name : 'Pedrao',
    image : 'https://i.pinimg.com/236x/1e/02/f2/1e02f22aad1745de5019d8e7dcd23320.jpg',
    imageSize : 90
}

function User1() {
    return(
        <>
            <h1 className="text-blue-500">{user.name}</h1>
            <img 
                src={user.image} 
                alt= '{user.name} pfp'
                style={{
                    width: user.imageSize,
                    height: user.imageSize,
                    borderRadius: 100
                }} />
        </>
    )
}

export default User1