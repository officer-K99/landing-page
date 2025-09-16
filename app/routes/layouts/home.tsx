import { Outlet } from "react-router";
import Hero from "~/components/Hero";

const HomeLayout = () => {
  return (
    <>
      <Hero
        name="amir"
        text="Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus qui commodi obcaecati aliquam iste nihil a corporis natus totam esse repellat magnam aperiam vero maiores earum, provident voluptas ab velit!"
      />
      <section className="max-w-6xl mx-auto px-6 my-8">
        <Outlet />
      </section>
    </>
  );
};

export default HomeLayout;
