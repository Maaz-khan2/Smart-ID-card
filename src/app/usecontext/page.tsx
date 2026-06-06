    //  USECONTACT HOOK




import React from "react";
import A from "./A"; // Importing default export `A`
import B from "./B"; // Assuming `B` is also a default export

function Result() {
  return (
    <div>
      <A>
        <B />
      </A>
    </div>
  );
}

export default Result;
