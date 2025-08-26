import {Box, TextField, Button} from "@mui/material";
import axios from "axios";
import React, {useEffect, useState} from "react";

function home() {
    const APIKey = "4b32dfee";
    // Layout search functionality
    //call api on page load, display top 9
    const topMovies = [
        'Deadpool',
        'Free Guy',
        'John Wick',
        'Final Destination',
        'Haunting of Connecticut',
        'Weird Science',
        'Deep Impact',
        'Deep Cover',
        'Wizard of Oz',
        'Wicked'
    ]
    const [searchInput, setSearchInput] = useState(""); //textbox
    const [movies, setMovies] = useState([]); //make sure it's an array so it won't crash immediately

    useEffect(() =>{
     async function getStarterMovies(){
try {
    const movieArray = []
    for(let movie of topMovies){
const response = await axios.get(`https://omdbapi.com/?apikey=4b32dfee&s=${movie}`)
    movieArray.push(response.data.Search[0])


    }
    setMovies(movieArray)

} catch (error) {
    console.log(error)
}
     }
     getStarterMovies()
    }, [])//empty if we only want it running once

    return (
        <Box sx={{mt: 25, display: "flex", flexDirection: "column", justifyContent: "center"}}>
            <Box sx={{display: "flex", justifyContent: "center"}}>
                <TextField sx={{border: "black solid 2px", width: "25%"}} placeholder="Search for movies..." />

                <Button sx={{ml: "20px", backgroundColor: "goldenrod", color: "green"}}>Search</Button>
            </Box>
            <Box sx={{
                display: 'flex', 
                flexDirection: 'row', 
                flexWrap: 'wrap', 
                justifyContent: 'space-evenly', 
                alignItems: 'center'
               
                }}>
                {
                    // use () this to return elements
                movies.map(movie => (
                    <Box key={movie.imdbID}
                    sx={{width: '50px', flex: '1 1 33%'}}>
                        <img style={{width: '150px'}} src={movie.Poster} />
                    </Box>
                ))
                }
            </Box>
        </Box>
    );
}

export default home;
