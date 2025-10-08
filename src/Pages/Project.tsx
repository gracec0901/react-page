import './CSS/Project.css';

function Project() {

    return (
    <section className="projects">
        <div className="projectOne">
        <h2>Urban Notes</h2>
        <p>An application allowing the user to explore their cities’ art and culture through the use of augmented reality. By using their mobile phone, users can add their own virtual note onto the piece of art and through premade AR stories, they can see the stories behind the art and artists come to life.</p>
        <a href="/Projectone" className="projectButtonOne">+</a>
        </div>

        <div className="projectTwo">
        <h2>Immersive Design</h2>
        <p>I completed a Specialisation in Immersive Design at Hogeschool Utrecht in The Netherlands. This experience was immensely impactful, as it allowed me to apply the principles I learned to all my projects, enhancing their immersion, interactivity, and user engagement.</p>
        <a href="/Projecttwo" className="projectButtonTwo">+</a>
        </div>

        <div className="projectTwo">
        <h2>Interaction & Experience Design</h2>
        <p>I am currently studying a Masters in Interaction and Experience Design at the University of Limerick</p>
        <a href="/Projectthree" className="projectButtonThree">+</a>
        </div>
    </section>



    );
}

export default Project;