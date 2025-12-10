import { useState } from 'react'
import CreateCV from './create'

function DetailInput() {
    const [values, setValues] = useState(
        [ 
           "", "", "", "", "", "", ""
        ]
      );
      const [state, setState] = useState("creating");
  


   const handleChange = (e) => {
      const copy = structuredClone(values);
      copy[e.target.className] = e.target.value;
      setValues(copy);
   };

   const handleSubmit = () => {
       setState("created");
   }

   return (
     (state === "creating") ?
     <section className='information-input'>
         <form onSubmit={(e) => { e.preventDefault() }}>
             <h2>General Information</h2>
             <div className='input-div'>
                 <label htmlFor="name">Full Name:</label>
                 <input type='text' name="name" id="name" placeholder='John Doe' value={values[0]} onChange={handleChange} className={0} required></input>
             </div>
             <div className='input-div'>
                 <label htmlFor='email'>Email:</label>
                 <input type="text" name="email" id="email" placeholder='johndoe@gmail.com' value={values[1]} onChange={handleChange} className={1} required></input>
             </div>
             <div className='input-div'>
                 <label htmlFor='phone'>Phone number:</label>
                 <input type='text' name="phone" id="phone" placeholder='555-555-555' value={values[2]} onChange={handleChange} className={2} required></input>
             </div>
             <h2>Educational Experience:</h2>
             <div className='input-div'>
                 <label htmlFor='school'>School name:</label>
                 <input type='text' name='school' id='school' placeholder='MIT' value={values[3]} onChange={handleChange} className={3} required></input>
             </div>
             <div className='input-div'>
                 <label htmlFor='study'>Title of study:</label>
                 <input type='text' name='study' id='study' placeholder='Degree' value={values[4]} onChange={handleChange} className={4} required></input>
             </div>
             <div className='input-div'>
                 <label htmlFor='time'>Date of study:</label>
                 <input type='text' name='time' id='time' placeholder='1/1/25' value={values[5]} onChange={handleChange} className={5} required></input>
             </div>
             <h2>Practical Experience:</h2>
             <div className='input-div'>
                 <label htmlFor='message'></label>
                 <textarea cols='30' rows='4' id='message' name='message' placeholder='Your experience' value={values[6]} onChange={handleChange} className={6} required></textarea>
             </div>
             <button type='submit' onClick={handleSubmit}>Create CV</button>
         </form>
     </section>
     : <CreateCV values={values} handleClick={() => setState("creating")} />
   )
}


export default DetailInput