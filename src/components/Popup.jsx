import { useEffect, useState } from "react";

const Popup = () => {
  const [data, setData] = useState([]);
  const [iSloading, setiSloading] = useState(true);
  const [error, seterror] = useState(null);

  useEffect(function () {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setData(data);
        setiSloading(false);
      })
      .catch((error) => {
        seterror(error);
        setiSloading(false);
      });
  }, []);

  if (iSloading) return <p>loading...</p>;
  if (error) return <p>"error :{error.message}"</p>;

  return (
    <div>
      <h1>hello from Popup</h1>
      <ul>
        {data.map((eachllement) => {
          return (
            <>
              <li>{eachllement.title}</li>
              <li>{eachllement.title}</li>
              <li>{eachllement.title}</li>
            </>
          );
        })}
      </ul>
    </div>
  );
};

export default Popup;
