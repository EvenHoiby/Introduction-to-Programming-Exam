# IntroTilProgrammeringEksamen
My exam submission for Intro to Programming (JavaScript) at Kristiania University, fall 2026.

The exam was a 3-hour supervised individual written exam covering JavaScript and DOM manipulation. It was written in a plain text file, without VS Code or any way to run and test the code.

After the exam I tested the code and fixed the small mistakes I found. examSubmission.pdf is the original submission, exactly as I handed it in. exam.html and exam.js are the corrected version. The HTML for task 1 was given in the exam, so that part is recreated.

To try it, download exam.html and exam.js to the same folder and open exam.html in a browser.

What I fixed from the exam submission:

Task 1: I wrote `box.style.left` instead of `boxDiv.style.left`, so the box never moved. I also added `position: relative` so that the box is able to move.

Task 3: I used `=` instead of `===` in the if statement, which breaks the whole script. The `<b>` tag in the heading was also not closed.

Task 4: I wrote that `doSomething(0, 5)` would give an error. It actually prints undefined, since reading an index that doesn't exist in an array just returns undefined in JavaScript.


The tasks:

Task 1: Move a box left and right with two buttons and count how many times it has moved.

Task 2: Show a list of games from an array when a button is clicked.

Task 3: Add your favourite Pokémon with a form, with a check that both fields are filled in.

Task 4: Explain in words what a given function does and what it prints.