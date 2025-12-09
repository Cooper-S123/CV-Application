function CreateCV({values, handleClick}) {
    return (
        <>
            <section className="CV">
                <h2>CV/Resume:</h2>
                <hr></hr>
                <h3>General Information:</h3>
                <p className="general-info">
                    <b>Name:</b> {values[0]}<br></br>
                    <b>Email:</b> {values[1]}<br></br>
                    <b>Phone:</b> {values[2]}<br></br>
                </p>
                <hr></hr>
                <h3>Education Experience:</h3>
                <p className="education-info">
                <b>School Name</b> {values[3]}<br></br>
                <b>Title of Study:</b> {values[4]}<br></br>
                <b>Date of study:</b> {values[5]}<br></br>
                </p>
                <hr></hr>
                <h3>Practical Experience:</h3>
                <p className="practical-info">
                    <b>Practical Experience:</b><br></br>
                    {values[6]}
                </p>
            </section>
            <button type="button" onClick={handleClick}>Edit</button>
        </>
    )
}

export default CreateCV