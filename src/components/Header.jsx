import blogData from "../data/blog";

const Header = ({ name = blogData.name }) => {
  return (
    <header>
      <h1>{name}</h1>
    </header>
  );
}


export default Header;