**1. Search Bar **

import React, { useState } from"react";

constdevelopers= [

{

    id: 1,

    name: "Subrat",

    role: "Frontend Developer",

    available: true,

},

{

    id: 2,

    name: "Rahul",

    role: "Backend Developer",

    available: false,

},

{

    id: 3,

    name: "Priya",

    role: "UI Designer",

    available: true,

},

{

    id: 4,

    name: "Amit",

    role: "React Developer",

    available: false,

},

];

constApp= () => {

const [search, setSearch] =useState("");

const [showAvail, setShowAvail] =useState(false);

constfilteredDevelopers=developers.filter((developer) => {

    constmatchesSearch=developer.name

    .toLowerCase()

    .includes(search.toLowerCase());

    constmatchesAvailability=!showAvail||developer.available;

    returnmatchesSearch&&matchesAvailability;

});

return (

    `<div>`

    <input

    type="search"

    value={search}

    onChange={(e) =>setSearch(e.target.value)}

    placeholder="Enter to search"

    />

    `<div>`

    `<label>`

    <input

    type="checkbox"

    checked={showAvail}

    onChange={(e) =>setShowAvail(e.target.checked)}

    />

    Show only available developers

    `</label>`

    `</div>`

    {filteredDevelopers.map((dev) => (

    <div

    key={dev.id}

    style={{

    border: "1px solid #ccc",

    padding: "10px",

    margin: "10px 0",

    }}

    >

    `<h3>`{dev.name}`</h3>`

    `<p>`{dev.role}`</p>`

    <pstyle={{ color: dev.available?"green":"red" }}>

    Status: {dev.available?"✓ Available":"✗ Not Available"}

    `</p>`

    `</div>`

    ))}

    `</div>`

);

};

export default App;
