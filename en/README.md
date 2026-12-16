# Open the counter · VG1 IM

[GitHub](https://github.com/avedevelop/vg1-counter)

Pick one route. If you only want to do the exercise, use option 2.

## Option 1 · Your own GitHub repository

1. Sign in to GitHub. On the template page, select Use this template → Create a new repository.

2. Enter a name such as my-counter and select Create repository. This is your own copy.

3. In your copy, select Code → HTTPS and copy the address. In VS Code choose Terminal → New Terminal, or open your computer’s terminal. Go to the folder where you want to download the project.

4. Type git clone in the terminal, add a space, paste the address without brackets and press Enter. The command downloads the project into a new folder.

5. If you named it my-counter, run cd my-counter. Otherwise, use your own name. In VS Code choose File → Open Folder and open the downloaded folder.

## Option 2 · Keep it on your computer

You do not need a GitHub account for this route. Choose Terminal → New Terminal in VS Code, or open your computer’s terminal. Paste this command and press Enter:

```sh
git clone https://github.com/avedevelop/vg1-counter
```

When it finishes, run the command below. In VS Code choose File → Open Folder and open the downloaded folder. Do not push changes to someone else’s template.

```sh
cd vg1-counter
```

### No Git? Download a ZIP

Open the template → Code → Download ZIP. In Downloads, extract the archive: on Windows, right-click → Extract All; on Mac, double-click it. Open the extracted folder in VS Code, not the ZIP.

## 2. Open the counter

1. In the downloaded project, go into the en folder. Double-click en/index.html to open it in your browser. Click “+” once: the counter should show 1.

2. In VS Code, open en/app.js from that same folder. Edit only app.js. You do not need to install or run npm or Live Server.

## 3. Change the counter

count is a variable: it holds a number. A function is a few lines of code that run together. The “+” button already runs plus(); the show() line updates the number on the page.

After each task, save app.js (Ctrl+S or ⌘S), refresh the browser tab and test the buttons. Refreshing starts the counter at zero again.

1. In plus(), change 1 to 2. Save, refresh and click “+” once: you should see 2.

2. In minus(), use plus() as an example but subtract 1. Save, refresh, click “+” and then “−”: you should see 1.

3. In resetCount(), set the number back to zero. Save, refresh, click “+” and then “Reset”: you should see 0.

**+ → + → − → 0: 2 → 4 → 3 → 0**

<details>
<summary>show()</summary>

One line in plus() changes count; the other shows its new value. The “−” and “Reset” buttons are already connected to their functions. After changing count, also call show(). If the number never changes, check that both files are in the same folder, app.js is saved and the browser was refreshed.

</details>

<details>
<summary>Optional: upload your work to GitHub</summary>

Run these commands in the terminal, only from the folder of your own copy (option 1). It is also fine to show your result in the browser without uploading anything.

```sh
git add .
git commit -m "Complete counter"
git push
```

</details>
