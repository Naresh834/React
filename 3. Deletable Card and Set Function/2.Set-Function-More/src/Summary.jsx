/*
1. State React ke paas store hoti hai
const [num, setNum] = useState(0);

React internally value store karta hai, component sirf uski current value receive karta hai.

2. Component ke variables temporary hote hain

Har render par component dobara execute hota hai.

const [num, setNum] = useState(0);

num sirf current render ki value hai.

3. Primitive values (number, string, boolean)

❌ Direct update

num++;
name = "Suresh";

Ye sirf local variable change karta hai.

React State nahi badalti.

4. Sirf setState() React State update karta hai

✅

setNum(num + 1);
setName("Suresh");

Flow:

setState()
    ↓
React State Update
    ↓
Re-render
    ↓
UI Update
5. React ko re-render ka signal sirf setState() se milta hai
setCount(count + 1);

Iske bina React ko pata hi nahi chalta ki UI update karni hai.

6. Objects & Arrays Reference Types hain

❌

user.name = "Suresh";
array.push(10);

Ye original object/array ko mutate kar dete hain.

React ko signal nahi milta.

Agar baad me kisi aur state ki wajah se re-render hua, mutated data dikh sakta hai.

7. Objects/Arrays ko immutable tarike se update karo

✅

setUser({
  ...user,
  name: "Suresh",
});

setArray([...array, 10]);
Golden Rule ⭐
Primitive (num++) → Sirf local variable change hota hai.
Object Mutation (user.name = ...) → Original object change hota hai, React ko pata nahi chalta.
setState() → React State update + Re-render + UI Update.

Rule of thumb:
👉 React me state ko kabhi direct mutate mat karo. Hamesha setState() se nayi state create karke update karo.
*/