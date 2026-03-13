const user = {
    name: 'Outro user',
    image: 'https://preview.redd.it/what-is-the-most-mysterious-character-in-your-opinion-at-v0-xjur5uf093ke1.jpg?width=640&crop=smart&auto=webp&s=bd03639c125c8d89cdae448d4ea59b8d1bda4926',
    imageSize: 90
}


function User2() {
    return (
        <>
            <h1>{user.name}</h1>
            <img 
                src={user.image} 
                alt=""
                style={{
                    width: user.imageSize,
                    height: user.imageSize,
                    borderRadius: 100
                }} 
            />
        </>
    )
}

export default User2