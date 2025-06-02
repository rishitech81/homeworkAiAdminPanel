import React, { useEffect, useState } from 'react';
import { SmartToy, Person, Send, Code, ContentCopy } from '@mui/icons-material';
import { CircularProgress, IconButton, Tooltip } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { PromptsAction } from '../../../../redux/reducers/prompts/Prompts';
import { promptsSelector } from '../../../../redux/selectors/prompts/Prompts';
import SmartToyIcon from '@mui/icons-material/SmartToy';
const ChatMessage = ({ content, selector }) => {
    // const [questionPart, answerPart] = content.split('Answer:');
    // const question = questionPart.replace('Question:', '').trim();
    // const answer = answerPart.trim();

    const formatMessage = (text) => {
        return text.split('\n').map((line, i) => {
            if (line.match(/^```(\w+)?/)) return null;
            if (line.match(/^```$/)) return null;

            const codeMatch = line.match(/`([^`]+)`/);
            if (codeMatch) {
                return (
                    <code key={i} className="bg-gray-100 px-1.5 py-0.5 rounded font-mono text-sm">
                        {codeMatch[1]}
                    </code>
                );
            }

            return <p key={i} className="mb-2 last:mb-0">{line}</p>;
        });
    };

    return (
        <div className="space-y-4">
            {/* User Question */}
            <div className="flex flex-col justify-start max-w-[85%] gap-2">
                <div className='flex items-center gap-1'>
                    <div className="h-6 w-6 rounded-full bg-gray-100 backdrop-blur-sm  flex items-center justify-center">
                        <span className="text-sm font-medium bg-clip-text text-[#60B5FF] uppercase">
                            {selector?.data?.data?.User?.name?.charAt(0) || 'U'}
                        </span>
                    </div>
                    <span className='text-xs font-semibold'>{selector?.data?.data?.User?.name || 'User'}</span>
                </div>
                {content?.file && 
                    content?.file?.toLowerCase().includes('.pdf') ? 
                        <a href={content.file} target="_blank" rel="noopener noreferrer" className="px-1 py-1 w-24 flex justify-center items-center rounded-md border text-sm font-semibold border-blue-500">
                            View PDF
                        </a>
                         :
                        <img src={content?.file} alt='img' className='w-32 aspect-3/2 rounded-md' />
                        }


                {content?.question ? <div className="bg-gray-100 p-3 rounded-lg rounded-tl-none shadow-sm w-fit">
                    <div className="text-gray-800">
                        {/* {formatMessage(question)} */}
                        {content?.question}
                    </div>
                </div> :
                    <img src={content?.file} alt='img' className='w-18 aspect-3/2 rounded' />
                }
            </div>

            {/* AI Answer */}
            <div className="flex flex-col items-end justify-end w-full gap-2">
                <div className='flex items-center gap-1'>
                    <span className='text-xs font-semibold'>Digitrix</span>
                    <div className="h-6 w-6 rounded-full bg-transparent backdrop-blur-sm  flex items-center justify-center">
                        <span className="text-sm font-medium bg-clip-text text-[#60B5FF] uppercase">
                            <SmartToy sx={{ height: 18, width: 18 }} color='#60B5FF' />
                        </span>
                    </div>

                </div>
                <div className="bg-blue-50 p-3 rounded-lg rounded-tr-none shadow-sm w-fit max-w-[85%] border border-blue-100 relative group">
                    <div className="text-gray-800">
                        {/* {formatMessage(answer)} */}
                        {content?.answer}
                    </div>

                    {/* Action Buttons - Only show on hover */}
                    <div className="absolute -top-3 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 bg-white/90 rounded-full p-1 shadow-sm border border-gray-200">
                        <Tooltip title="Copy code" arrow>
                            <IconButton size="small" className="text-gray-600 hover:bg-gray-100">
                                <ContentCopy fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PromptDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const selector = useSelector(promptsSelector);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (id) {
            dispatch(PromptsAction?.get({ chatId: id }))
        }
    }, [id, dispatch]);
    useEffect(() => { console.log(selector?.data) }, [selector])

    if (selector?.isFetching) {
        return (
            <div className="flex justify-center items-center h-96">
                <CircularProgress />
            </div>
        );
    }

    if (!selector.data) {
        return (
            <div className="flex justify-center items-center h-full text-gray-500">
                No prompt data found
            </div>
        );
    }


    return (
        <div className="w-full shadow-lg rounded-lg">
            {/* Header */}
            <div className="flex justify-between items-center px-4 py-2 bg-[#60B5FF] rounded-t-lg ">
                <div className="flex items-center gap-2">
                    <div className="h-12 w-12 rounded-full bg-white backdrop-blur-sm border border-white/30 shadow-sm flex items-center justify-center">
                        <span className="text-lg font-medium bg-clip-text text-[#60B5FF] uppercase">
                            {selector?.data?.data?.User?.name?.charAt(0) || 'U'}
                        </span>
                    </div>
                    <div className="text-xs text-gray-500 flex flex-col items-start text-white">
                        <span className='text-lg font-semibold'>{selector?.data?.data?.User?.name || 'User'}</span>
                        <span>{selector?.data?.data?.User?.email || ''}</span>
                    </div>
                </div>
            </div>

            {/* Chat Container */}
            <div className="bg-white backdrop-blur-lg rounded-b-lg border border-white/20 overflow-hidden pb-4">
                {/* Messages */}
                <div className="p-6 space-y-8 h-[70vh] overflow-y-auto">
                    {selector?.data?.data?.ChatData?.map((content, index) => (
                        <ChatMessage selector={selector} key={`${id}-${index}`} content={content} />
                    ))}
                </div>

                {/* Input Area */}
                {/* <div className="border-t border-white/20 p-4 bg-gray-300 backdrop-blur-sm">
                    <div className="flex items-center gap-2">
                        <div className="flex-1 bg-white/70 backdrop-blur-sm rounded-full px-4 py-3 shadow-inner border border-white/30">
                            <input
                                type="text"
                                placeholder="Send anything ..."
                                className="w-full bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
                            />
                        </div>
                        <button className="cursor-pointer h-12 w-12 rounded-full bg-[#60B5FF] text-white flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow">
                            <Send />
                        </button>
                    </div>
                </div> */}
            </div>
        </div>
    );
};

export default PromptDetails;