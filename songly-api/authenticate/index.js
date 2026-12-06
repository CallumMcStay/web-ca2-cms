import jwt from 'jsonwebtoken';
import Artist from '../api/artists/artistModel';

const authenticate = async (request, response, next) => {
    try { 
        const authHeader = request.headers.authorization;
        if (!authHeader) throw new Error('No authorization header');

        const token = authHeader.split(" ")[1];
        if (!token) throw new Error('Bearer token not found');

        const decoded = await jwt.verify(token, process.env.SECRET); 
        console.log(decoded);

        // Assuming decoded contains an artistname field
        const artist = await Artist.findByArtistName(decoded.artistname); 
        if (!artist) {
            throw new Error('Artist not found');
        }
        // Optionally attach the artist to the request for further use
        request.artist = artist; 
        next();
    } catch(err) {
        next(new Error(`Verification Failed: ${err.message}`));
    }
};

export default authenticate;
