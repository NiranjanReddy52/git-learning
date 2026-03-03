const Paragraph = document.getElementById('paragraph');
const titles = document.getElementById('titles')
const Button = document.getElementById('button');

titles.insertAdjacentHTML('beforeend' ,'<h2>Web Design &<h2>');
titles.insertAdjacentHTML("beforeend","<h3>Development</h3>");
titles.insertAdjacentHTML("beforeend","<h4>Course</h4>");

Button.insertAdjacentHTML("beforeend","<button class='join-us'>JOIN US</button>");

const array = [
    "Web Design is a specialisation of the design stream.They also use HTML.",
    "CSS.WYSIWYG editing software. mark up validators etc..",
    "to create design elements."
];

// array.forEach(function(arr){
//     const result = `<p class="paragraph">${arr}<p>`;
//     Paragraph.insertAdjacentHTML("beforeend",result);
// });

array.forEach((arr) =>{
    const result = `<p class="paragraph">${arr}<p>` 
    Paragraph.insertAdjacentHTML("beforeend",result);
});