# React File Explorer

A modern file explorer application built with React, Redux Toolkit, and Vite. This application allows users to navigate through a file system, view files, and perform basic file operations like creating, renaming, and deleting files and folders.

## Features

- **Tree-like Navigation**: Expandable and collapsible directory structure in the sidebar.
- **File and Folder Operations**: Create, rename, and delete files and folders.
- **File Viewing**: Open and view file contents in the main area.
- **Responsive Design**: Works on different screen sizes.
- **State Management**: Uses Redux Toolkit for efficient state management.
- **Icons**: Uses React Icons for folder and file representations.

## Technologies Used

- React 18
- Redux Toolkit
- Vite
- React Icons
- CSS3

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd react-file-explorer
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

- **Navigation**: Click on folders in the sidebar to expand/collapse them.
- **Select Items**: Click on any file or folder to select it and view details in the main area.
- **Add Files/Folders**: Select a folder and use the toolbar buttons to add new files or folders.
- **Rename/Delete**: Select an item and use the rename or delete buttons in the toolbar.

## Project Structure

```
src/
 components/
   ─ Sidebar.jsx
   ─ TreeNode.jsx
   ─ FileView.jsx
   ─ Toolbar.jsx
── features/
   ─ fileSystem/
        fileSystemSlice.jsx
─ data/
    IntialFileSystem.js
─ app/
   store.js
 App.jsx
 main.jsx
 styles.css


