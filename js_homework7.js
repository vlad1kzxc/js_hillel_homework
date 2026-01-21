var words = ["Wonderful", "Joyful", "Happiness", "Time", "Task", "Apple"];

var pattern = /^[^aA]{6,}$/;
var validWords = [];

for (var i = 0; i < words.length; i++) {
    if (pattern.test(words[i])) {
        validWords.push(words[i]);
    }
}

console.log(validWords);