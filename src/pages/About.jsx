export default function About() {
  return (
    <section className="details">
      <h1>About</h1>
      <p>
        Recipe Finder is a React app built for CPIT-405 (Internet Applications)
        Lab 9 at King Abdulaziz University.
      </p>
      <p>
        It searches recipes with the Spoonacular <code>recipes/complexSearch</code>{" "}
        endpoint when you submit the form (<code>fetch</code> with{" "}
        <code>useState</code>), and loads a recipe's ingredients, instructions and
        image from <code>recipes/&#123;id&#125;/information</code> when its page
        opens (<code>fetch</code> with <code>useEffect</code>). React Router moves
        between the pages.
      </p>
      <p>Made by Ali Judah.</p>
    </section>
  );
}
