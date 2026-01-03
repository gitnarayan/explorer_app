import { createSlice } from '@reduxjs/toolkit';
import  initialFileSystem  from '../../data/intialFileSystem';
import { v4 as uuid } from 'uuid';




const fileSystemSlice = createSlice({
    name: 'fileSystem',
    initialState: {
        tree: initialFileSystem,
        selectNode: null,
        error: null
    },
    reducers: {
        selectNode(state, action) {
            state.selectNode = action.payload;
        },

        addNode(state, action) {
            const { parentId, name, type } = action.payload;


            const addRecursively = (node) => {
                if (node.id === parentId && node.type === 'folder') {

                    node.children.push({
                        id: Date.now().toString(),
                        name,
                        type,
                        children: type === 'folder' ? [] : undefined,

                        content: type === 'file' ? '' : undefined,
                    });
                } else if (node.children) {
                    node.children.forEach(addRecursively);
                }
            };
            addRecursively(state.tree);
        },

        deleteNode(state, action) {
            const deleteRecursively = (node) => {
                if (!node.children) return;


                node.children = node.children.filter(child => child.id !== action.payload);

                node.children.forEach(deleteRecursively);
            };

            deleteRecursively(state.tree);
            state.selectNode = null;
        },



        renameNode: (state, action) => {
            const { id, newName } = action.payload;

            const renameRecursively = (node) => {
                if (node.id === id) {
                    node.name = newName;

                    if (node.children)
                        node.children.forEach(renameRecursively);
                }
                };

                renameRecursively(state.tree);
            }
        }
    });

export const { selectNode, addNode, deleteNode, renameNode } = fileSystemSlice.actions;
export default fileSystemSlice.reducer;



