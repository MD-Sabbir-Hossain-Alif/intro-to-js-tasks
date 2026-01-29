# Project Tasks

This README documents four basic programming tasks, including problem descriptions, input/output formats, sample inputs, and expected outputs.

---

## Task 1: Calculate Returned Money

You went to a supermarket to buy **1 kg of oranges** and **1 kg of apples**. Calculate how much money the shopkeeper will return.

### Input

* The first line contains the amount of money you have (in taka).
* The second line contains the total cost of 1 kg of oranges and 1 kg of apples.

### Output

* Print the amount of money returned.

### Sample Input

```
1000
700
```

### Sample Output

```
300
```

---

## Task 2: Average Marks Calculation

Write a program to calculate the average marks of the following five subjects:

* Mathematics
* Biology
* Chemistry
* Physics
* Bangla

### Input

* The first line contains the marks of the five subjects in the order listed above.

### Output

* Print the average marks rounded to **2 decimal places**.

### Sample Input

```
75.25, 65, 80, 35.45, 99.50
```

### Sample Output

```
71.04
```

---

## Task 3: Remainder After Division

Your task is to divide a given number by **5** and print the remainder.

### Input

* The first line contains an integer number.

### Output

* Print the remainder after dividing the number by 5.

### Sample Input

```
119
```

### Sample Output

```
4
```

---

## Task 4: JavaScript `isNaN()` Explanation

Consider the following JavaScript code snippets:

```javascript
var a = isNaN('11');
var a = isNaN(2 - 10);
```

### Explanation

1. **`isNaN('11')`**

   * `'11'` is a string, but JavaScript can convert it into a number.
   * Since `11` is a valid number, `isNaN('11')` returns **false**.

2. **`isNaN(2 - 10)`**

   * `2 - 10` results in `-8`.
   * `-8` is a valid number, so `isNaN(2 - 10)` also returns **false**.

### Final Result

Both statements will return:

```
false
```