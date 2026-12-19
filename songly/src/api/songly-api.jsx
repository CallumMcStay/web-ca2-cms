export const getSongs = async () => {
    const response = await fetch(
        `http://localhost:8080/api/songs`, {
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return response.json();
};

export const getFavoriteSongs = async () => {
    const response = await fetch(
        `http://localhost:8080/api/songs/favorites`, {
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return response.json();
};

export const addSong = async(data) => {
    const res = await fetch(
        `http://localhost:8080/api/songs`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
        return res.json();
};

export const addSongToFavorites = async(id) => {
    const res = await fetch(
        `http://localhost:8080/api/songs/favorites/${id}`,
        {
            method: 'POST',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
        return res.json();
};

export const deleteSong = async (id) => {
    const res =  fetch(
        `http://localhost:8080/api/songs/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res;
};

export const removeSongFromFavorites = async (id) => {
    const res =  fetch(
        `http://localhost:8080/api/songs/favorites/${id}`,
        {
            method: 'DELETE',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res;
};

export const clearFavorites = async () => {
    const res =  fetch(
        `http://localhost:8080/api/songs/favorites/clear`,
        {
            method: 'PUT',
            headers: {
                'Authorization': window.localStorage.getItem('token')
            }
        }
    )
    return res;
};

export const updateSong = async (data) => {
    const res = await fetch(
        `http://localhost:8080/api/songs/${data._id}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': window.localStorage.getItem('token')
            },
            body: JSON.stringify(data)
        }
    )
        return res.json();
};

export const login = async (artistname, password) => {
    const response = await fetch('http://localhost:8080/api/artists', {
        headers: {
            'Content-Type': 'application/json',
            'Authorization': window.localStorage.getItem('token')
        },
        method: 'post',
        body: JSON.stringify({ artistname: artistname, password: password })
    });
    return response.json();
};

export const signup = async (artistname, password) => {
    const response = await fetch('http://localhost:8080/api/artists?action=register', {
        headers: {
            'Content-Type': 'application/json'
        },
        method: 'post',
        body: JSON.stringify({ artistname: artistname, password: password })
    });
    return response.json();
};
