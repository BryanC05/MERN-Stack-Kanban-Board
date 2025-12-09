import { useEffect, useState } from 'react';
import axios from 'axios';
import { 
  DragDropContext, 
  Droppable, 
  Draggable, 
  type DropResult,
  type DroppableProvided,
  type DraggableProvided
} from '@hello-pangea/dnd';

interface Card {
  _id: string;
  title: string;
}

interface List {
  _id: string;
  title: string;
  cards: Card[];
}

interface BoardData {
  _id: string;
  title: string;
  lists: List[];
}

const KanbanBoard = () => {
  const [board, setBoard] = useState<BoardData | null>(null);
  const [loading, setLoading] = useState(true);

  const boardId = "6937dba6b6d70ee7a7ed0287"; 

  useEffect(() => {
    const fetchBoard = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/boards/${boardId}`);
        setBoard(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchBoard();
  }, []);

  const onDragEnd = async (result: DropResult) => {
    if (!result.destination || !board) return;

    const { source, destination } = result;
    const newBoard = { ...board };

    const sourceListIndex = newBoard.lists.findIndex(l => l._id === source.droppableId);
    const destListIndex = newBoard.lists.findIndex(l => l._id === destination.droppableId);
    
    if (sourceListIndex === -1 || destListIndex === -1) return;

    const sourceList = newBoard.lists[sourceListIndex];
    const destList = newBoard.lists[destListIndex];

    const [movedCard] = sourceList.cards.splice(source.index, 1);
    destList.cards.splice(destination.index, 0, movedCard);

    setBoard(newBoard);

    try {
        const sourceCardIds = sourceList.cards.map(c => c._id);
        const destCardIds = destList.cards.map(c => c._id);

        await axios.put(`http://localhost:5000/api/boards/lists/${sourceList._id}/cards`, { cardIds: sourceCardIds });
        if (sourceList._id !== destList._id) {
            await axios.put(`http://localhost:5000/api/boards/lists/${destList._id}/cards`, { cardIds: destCardIds });
        }
    } catch (err) {
        console.error("Failed to save drag", err);
    }
  };

  const addList = async () => {
    const title = prompt("Enter list title:");
    if (!title) return;
    try {
      const res = await axios.post(`http://localhost:5000/api/boards/${boardId}/lists`, { title, boardId });
      if (board) setBoard({ ...board, lists: [...board.lists, { ...res.data, cards: [] }] });
    } catch (err) {
      alert("Failed to create list");
    }
  };

  const addCard = async (listId: string) => {
    const title = prompt("Enter card title:");
    if (!title || !board) return;
    try {
      const res = await axios.post(`http://localhost:5000/api/boards/${listId}/cards`, { title, listId, boardId });
      const newLists = board.lists.map(list => {
          if (list._id === listId) return { ...list, cards: [...list.cards, res.data] };
          return list;
      });
      setBoard({ ...board, lists: newLists });
    } catch (err) {
      alert("Failed to add card");
    }
  };

  const deleteCard = async (listId: string, cardId: string) => {
    if (!confirm("Delete this card?")) return;
    if (board) {
      const newLists = board.lists.map(list => {
        if (list._id === listId) {
          return { ...list, cards: list.cards.filter(c => c._id !== cardId) };
        }
        return list;
      });
      setBoard({ ...board, lists: newLists });
    }

    try {
      await axios.delete(`http://localhost:5000/api/boards/${listId}/cards/${cardId}`);
    } catch (err) {
      alert("Failed to delete card");
    }
  };

  const deleteList = async (listId: string) => {
    if (!confirm("Delete this list and all its cards?")) return;
    if (board) {
      const newLists = board.lists.filter(l => l._id !== listId);
      setBoard({ ...board, lists: newLists });
    }

    try {
      await axios.delete(`http://localhost:5000/api/boards/${boardId}/lists/${listId}`);
    } catch (err) {
      alert("Failed to delete list");
    }
  };

  if (loading) return <div className="p-10 text-xl text-white">Loading Board...</div>;
  if (!board) return <div className="p-10 text-xl text-red-500">Board not found</div>;

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="flex flex-col h-screen bg-blue-600">
        <div className="p-6 bg-blue-800 shadow-md">
          <h1 className="text-3xl font-bold text-white text-center">
            {board.title}
          </h1>
        </div>

        <div className="flex-1 overflow-x-auto p-10 pl-20">
          <div className="flex flex-row items-start gap-6 w-max">
            
            {board.lists.map((list) => (
              <Droppable key={list._id} droppableId={list._id}>
                {(provided: DroppableProvided) => (
                  <div 
                    ref={provided.innerRef} 
                    {...provided.droppableProps}
                    className="bg-gray-200 p-4 w-80 rounded-xl shadow-lg shrink-0 flex flex-col gap-3"
                  >
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-bold text-gray-800 text-lg">{list.title}</h3>
                      <button 
                        onClick={() => deleteList(list._id)}
                        className="text-red-500 hover:text-red-700 text-sm font-bold px-2"
                      >
                        ✕
                      </button>
                    </div>
                    
                    <div className="flex flex-col gap-3 min-h-[50px]">
                      {list.cards.map((card, index) => (
                        <Draggable key={card._id} draggableId={card._id} index={index}>
                          {(provided: DraggableProvided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md cursor-grab border border-gray-200 group flex justify-between items-start"
                            >
                              <span className="text-gray-700 font-medium">{card.title}</span>
                              
                              <button 
                                onClick={(e) => {
                                  e.stopPropagation();
                                  deleteCard(list._id, card._id);
                                }}
                                className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity font-bold ml-2"
                              >
                                ✕
                              </button>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>

                    <button 
                      onClick={() => addCard(list._id)} 
                      className="w-full py-2 mt-2 text-sm font-semibold text-gray-600 hover:bg-gray-300 rounded transition-colors"
                    >
                      + Add a card
                    </button>
                  </div>
                )}
              </Droppable>
            ))}

            <div className="w-80 shrink-0">
              <button 
                onClick={addList} 
                className="w-full py-4 bg-white/20 hover:bg-white/30 text-white font-bold rounded-xl text-left px-6 transition-colors border-2 border-transparent hover:border-white/40"
              >
                + Add another list
              </button>
            </div>
          </div>
        </div>
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;