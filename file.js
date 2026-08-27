// CIA 2 L&T Eductech
// Shaun Davis S 2462147	5BTCSAIML C
//Github: https://github.com/shaundx5/lntfilerepo


const fs = require("node:fs"); const path = require("node:path");
const taskFile = path.join( dirname, "tasks.txt"); let taskCount = 0;
console.log("Task Logger Started");
//-  Task 2 and Task 3: Demonstrating non-blocking file reading. fs.readFile(taskFile, "utf8", (error, data) => {
if (error) {
console.log("No existing tasks found."); return;
}
taskCount = data.trim() ? data.trim().split("\n").length : 0; console.log("Existing tasks:");
console.log(data);
});
console.log("This message prints before the file contents.");
// -  Task 4: Timestamp formatting moved from the Node.js REPL.

function getTimestamp() {
return new Date().toLocaleString();
}
// -  Task 8: Callback-based implementation. function saveTaskCallback(task, callback) {
fs.appendFile(taskFile, `${task}\n`, "utf8", (error) => { if (error) {
callback(error); return;
}
taskCount++; callback(null);
});
}
// -  Task 10: Promise-based implementation. function saveTaskPromise(task) {
return fs.promises.appendFile(taskFile, `${task}\n`, "utf8")
.then(() => { taskCount++;
});
}
saveTaskPromise(timestampedTask)
.then(() => {
console.log("Task saved successfully using Promise.");
})
.catch((error) => {
console.error("Promise save failed:", error.message);
})
.finally(() => { process.stdin.pause();
});
});
}
/ / -  Task 5: Command-line argument using process.argv. const task = process.argv
.slice(2)
.filter((argument) => !argument.startsWith("--"))
.join(" "); if (task) {
const timestampedTask = `[${getTimestamp()}] ${task}`; process.stdout.write(`Save task "${timestampedTask}"? (y/n): `); process.stdin.once("data", (input) => {
const answer = input.toString().trim().toLowerCase();

if (answer !== "y") {
console.log("Task was not saved."); process.stdin.pause();
return;
}
// -  Task 8: Use the callback version with --callback. if (process.argv.includes("--callback")) {
saveTaskCallback(timestampedTask, (error) => { if (error) {
console.error("Callback save failed:", error.message);
} else {
console.log("Task saved successfully using callback.");
}
process.stdin.pause();
});
return;
}



// -  Task 9: Reminder timer. setTimeout(() => {
console.log("Reminder: review your tasks");
}, 5000);
//-  Task 9: Display the number of logged tasks every three seconds. const intervalId = setInterval(() => {
console.log(`Tasks logged so far: ${taskCount}`);
}, 3000);
setTimeout(() => { clearInterval(intervalId); console.log("Task counter stopped.");
}, 15000);
