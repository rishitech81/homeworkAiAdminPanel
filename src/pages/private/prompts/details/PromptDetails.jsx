import React, { useEffect, useRef, useState } from 'react';
import {
    SmartToy,
    ContentCopy,
    ZoomIn,
    Slideshow,
    TableChart,
    Article,
    PictureAsPdf,
    Pause,
    PlayArrow,
    Download,
    InsertDriveFile,
    MusicNote,
    Image as ImageIcon,
    ChevronLeft
} from '@mui/icons-material';
import { CircularProgress, IconButton, Tooltip, LinearProgress } from '@mui/material';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { PromptsAction } from '../../../../redux/reducers/prompts/Prompts';
import { promptsSelector } from '../../../../redux/selectors/prompts/Prompts';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Logo from "../../../../assets/brand/logo.png"
import { CommonBackButton } from '../../../../components/buttons/BackButton';
import { GetReplacedDocumentUrl } from '../../../../utils/urlReplace/ReplaceDocumentUrl';

const ChatMessage = ({ content, selector }) => {
    // Audio player component with progress bar
    const AudioPlayer = ({ src }) => {
        const audioRef = useRef(null);
        const [isPlaying, setIsPlaying] = useState(false);
        const [progress, setProgress] = useState(0);
        const [duration, setDuration] = useState(0);
        const [currentTime, setCurrentTime] = useState(0);

        const togglePlayPause = () => {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        };

        const handleTimeUpdate = () => {
            setCurrentTime(audioRef.current.currentTime);
            setProgress((audioRef.current.currentTime / duration) * 100);
        };

        const handleLoadedMetadata = () => {
            setDuration(audioRef.current.duration);
        };

        const formatTime = (time) => {
            const minutes = Math.floor(time / 60);
            const seconds = Math.floor(time % 60);
            return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
        };

        return (
            <div className="flex items-center gap-2 bg-gray-100 p-2 rounded-lg w-32">
                <button
                    onClick={togglePlayPause}
                    className="cursor-pointer h-6 w-6 flex justify-center items-center rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200"
                >
                    {isPlaying ? <Pause fontSize="10px" /> : <PlayArrow fontSize="10px" />}
                </button>
                <div className="flex-1 min-w-0">
                    <div className="w-full bg-gray-300 rounded-full h-1.5">
                        <div
                            className="bg-blue-600 h-1.5 rounded-full"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                    </div>
                </div>
                <audio
                    ref={audioRef}
                    src={GetReplacedDocumentUrl(src)}
                    onTimeUpdate={handleTimeUpdate}
                    onLoadedMetadata={handleLoadedMetadata}
                    onEnded={() => setIsPlaying(false)}
                />
            </div>
        );
    };

    // Handle file downloads
    const handleDownload = (url, filename) => {
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = filename; // Suggests a filename for download
        anchor.target = "_blank";   // Opens in a new tab
        anchor.rel = "noopener noreferrer";
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);

    }
    // File renderer with direct downloads for office files
    const renderFile = (fileUrl) => {
        if (!fileUrl) return null;

        // Check if this is a TTS audio URL
        if (fileUrl.includes('translate_tts')) {
            console.log("called here :", fileUrl)
            return <a href={GetReplacedDocumentUrl(fileUrl)} target="_blank" rel="noopener noreferrer">{fileUrl}</a>;
        }

        const extension = fileUrl.split('.').pop().toLowerCase().split('?')[0];
        let fileType, icon;

        switch (extension) {
            case 'pdf':
                fileType = 'PDF';
                icon = <PictureAsPdf fontSize="small" color="error" />;
                break;
            case 'doc':
            case 'docx':
                fileType = 'DOC';
                icon = <Article fontSize="small" color="primary" />;
                break;
            case 'xlsx':
            case 'csv':
                fileType = 'Sheet';
                icon = <TableChart fontSize="small" color="primary" />;
                break;
            case 'ppt':
            case 'pptx':
                fileType = 'PPT';
                icon = <Slideshow fontSize="small" color="primary" />;
                break;
            case 'png':
            case 'jpg':
            case 'jpeg':
            case 'gif':
                fileType = 'Image';
                icon = <ImageIcon fontSize="small" color="primary" />;
                return (
                    <div className="relative group w-32">
                        <img
                            src={GetReplacedDocumentUrl(fileUrl)}
                            alt="Uploaded content"
                            className="w-full aspect-3/2 rounded-md object-cover border border-gray-200"
                        />
                        <a href={GetReplacedDocumentUrl(fileUrl)} target="_blank" rel="noopener noreferrer"
                            // onClick={() => handleDownload(fileUrl, `image.${extension}`)}
                            className="absolute inset-0 rounded-md bg-black bg-opacity-0 group-hover:bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200"
                        >
                            <ZoomIn fontSize="small" className="text-white" />
                        </a>
                    </div>
                );
            case 'mp3':
            case 'wav':
            case 'm4a':
            case 'ogg':
                fileType = 'Audio';
                icon = <MusicNote fontSize="small" color="primary" />;
                return <AudioPlayer src={fileUrl} />;
            default:
                fileType = extension.toUpperCase();
                icon = <InsertDriveFile fontSize="small" />;
        }

        // For office files and others, force download
        return (
            <button
                onClick={() => handleDownload(GetReplacedDocumentUrl(fileUrl), `file.${extension}`)}
                className="cursor-pointer px-2 py-1.5 w-32 flex justify-center items-center rounded-md border text-xs font-semibold border-blue-500 hover:bg-blue-50"
            >
                {icon}
                <span className="ml-1">{fileType}</span>
            </button>
        );
    };

    // Process answer text with ReactMarkdown and handle TTS links
    const processAnswerText = (text) => {
        if (!text) return 'No answer provided';

        // Extract TTS URLs from the text
        const ttsUrlRegex = /(https:\/\/translate\.google\.com[^\s]+)/g;
        const ttsUrls = text.match(ttsUrlRegex) || [];

        // Replace TTS URLs with markdown links
        // const processedText = text.replace(ttsUrlRegex, (match) => `[TTS Audio](${match})`);

        return (
            <>
                <div className="prose prose-sm max-w-none">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {text}
                    </ReactMarkdown>
                </div>
                {ttsUrls && <a className="cursor-pointer text-blue-500" href={ttsUrls} target="_blank" rel="noopener noreferrer">{ttsUrls}</a>}
                {/* {ttsUrls.map((url, i) => (
                    <div key={i} className="mt-2">
                        <AudioPlayer src={url} />
                    </div>
                ))} */}
            </>
        );
    };

    return (
        <div className="space-y-4">
            {/* User Question */}
            <div className="flex flex-col justify-start max-w-[85%] gap-2">
                <div className='flex items-center gap-1'>
                    <div className="h-6 w-6 rounded-full bg-gray-100 backdrop-blur-sm flex items-center justify-center">
                        <span className="text-sm font-medium bg-clip-text text-[#60B5FF] uppercase">
                            {selector?.data?.data?.User?.name?.charAt(0) || 'U'}
                        </span>
                    </div>
                    <span className='text-xs font-semibold'>{selector?.data?.data?.User?.name || 'User'}</span>
                </div>

                {/* Render file based on type */}
                {content?.file && renderFile(content.file)}

                {content?.question && (
                    <div className="bg-gray-100 p-3 rounded-lg rounded-tl-none shadow-sm w-fit">
                        <div className="text-gray-800 text-wrap">
                            {content.question}
                        </div>
                    </div>
                )}
            </div>

            {/* AI Answer */}
            <div className="flex flex-col items-end justify-end w-full gap-2">
                <div className='flex items-center gap-1'>
                    <span className='text-xs font-semibold text-[#fc7c24]'>Assistant</span>
                    <div className="h-6 w-6 rounded-full bg-transparent backdrop-blur-sm flex items-center justify-center">
                        <img src={Logo} style={{height:18,width:18}}/>
                    </div>
                </div>
                <div className="bg-[#fff0e6] p-3 rounded-lg rounded-tr-none shadow-sm max-w-[85%] w-fit border border-blue-100 relative group">

                    <div className="prose prose-sm max-w-full text-gray-800 break-words whitespace-pre-wrap [&_pre]:whitespace-pre-wrap [&_pre]:break-words [&_code]:break-words">
                        {processAnswerText(content?.answer ?? "No answer provided")}

                    </div>


                    <div className="absolute -top-3 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1 bg-white/90 rounded-full p-1 shadow-sm border border-gray-200">
                        <Tooltip title="Copy" arrow>
                            <IconButton
                                size="small"
                                className="text-gray-600 hover:bg-gray-100"
                                onClick={() => navigator.clipboard.writeText(content.answer)}
                            >
                                <ContentCopy fontSize="small" />
                            </IconButton>
                        </Tooltip>
                    </div>
                </div>
            </div>
        </div >
    );
};

const PromptDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const selector = useSelector(promptsSelector);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (id) {
            dispatch(PromptsAction?.get({ chatId: id }));
        }
    }, [id, dispatch]);

    useEffect(() => {
        console.log(selector?.data)
    }, [selector]);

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
            <div className="flex justify-between items-center px-4 py-2 bg-gradient-to-r from-[#FF7F23] to-[#4793FF] rounded-t-lg ">
                <div className="flex items-center gap-2 ">
                    <button onClick={()=>{window.history.back()}} className='cursor-pointer text-white flex justify-center items-center'><ChevronLeft color='white' fontSize='medium'/></button>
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
            </div>
        </div>
    );
};

export default PromptDetails;