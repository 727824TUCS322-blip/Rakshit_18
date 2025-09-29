import './Header.css'
import react from "react";

const Head=()=>{
return(
     <>
     <div>
        <nav className='header'>
           <h1> Name </h1>
           <ul className='list'>
               <li className='li '>Home | </li>
               <li className='li'> About Us | </li>
               <li className='li'> Contact Us</li>
           </ul>
        </nav>
     </div>
     <div className='searchbar'>
        <input placeholder='Search' className='int'/>
     </div>
     <h1>Content</h1><br></br>
     <h1>Content</h1><br></br>
     <h1>Content</h1><br></br>
     <h1>Content</h1><br></br>
     <h1>Content</h1><br></br>
     <h1>Content</h1><br></br>
     <h1>Content</h1><br></br>
     <div className='footer'>
        <h1 >Contact</h1>
        <p>9992224442</p>
        <p>Name@gmail.com</p>
     </div>
     
     
     </>
)
}

export default Head;

