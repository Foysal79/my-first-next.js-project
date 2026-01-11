import Image from "next/image";

const GalleryPage = () => {
  return (
    <div>
      <h1 className="text-6xl text-center text-green-500 font-bold">gallery</h1>
      {/* <img
        className="w-5/12 h-4/6 mx-auto"
        src="https://media.iceportal.com/113891/photos/63612886_XL.jpg"
        alt="this regular images"
      /> */}
      <h1 className="text-2xl my-4">Next js optimize img</h1>
      <Image
        src="https://media.iceportal.com/113891/photos/63612886_XL.jpg"
        width={500}
        height={500}
        alt="this optimize images"
        className="mx-auto"
      />
    </div>
  );
};

export default GalleryPage;
