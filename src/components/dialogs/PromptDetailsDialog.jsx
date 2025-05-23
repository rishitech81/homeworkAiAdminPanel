import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Paper,
  Divider
} from '@mui/material';
import { formatDateWithMeridiem } from '../../utils/formateDates/FormateDates';

export const PromptsDetailDialog = ({ open, onClose, data, type }) => {
  const splitQuestionAnswer = (content) => {
    // Split by "Question:" and "Answer:" markers
    const questionMatch = content.match(/Question:\s*(.*?)\s*Answer:/is);
    const answerMatch = content.match(/Answer:\s*(.*)/is);
    
    return {
      question: questionMatch ? questionMatch[1].trim() : 'No question found',
      answer: answerMatch ? answerMatch[1].trim() : 'No answer found'
    };
  };

  const getDialogContent = () => {
    switch(type) {
      case 'prompts':
      case 'subject':
        return (
          <Box>
            <Typography variant="subtitle1" sx={{ mb: 2 }}>Details</Typography>
            <Box sx={{ mb: 3 }}>
              <Typography variant="body2" color="text.secondary">Subject: {data?.subject || 'N/A'}</Typography>
              <Typography variant="body2" color="text.secondary">Chapter: {data?.chapterName || 'N/A'}</Typography>
              <Typography variant="body2" color="text.secondary">Created: {data?.createdAt?formatDateWithMeridiem(data?.createdAt) : 'N/A'}</Typography>
            </Box>
            
            <Divider sx={{ my: 2 }} />
            
            <Typography variant="h6" gutterBottom>Chat Content</Typography>
            {data?.chatContent?.map((content, index) => {
              const { question, answer } = splitQuestionAnswer(content);
              return (
                <Paper key={index} elevation={0} sx={{  mb: 3 }}>
                  <Typography variant="subtitle2" color="primary" gutterBottom>
                    Question:
                  </Typography>
                  <Typography variant="body1" paragraph sx={{ whiteSpace: 'pre-wrap' }}>
                    {question}
                  </Typography>
                  
                
                  
                  <Typography variant="subtitle2" color="primary" gutterBottom>
                    Answer:
                  </Typography>
                  <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                    {answer}
                  </Typography>
                  { index+1!==data?.chatContent?.length&&<Divider sx={{ my: 1 }} />}
                </Paper>
              );
            })}
          </Box>
        );
      default:
        return (
          <Typography variant="body1">No details available</Typography>
        );
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md" // Increased to accommodate better content display
      fullWidth
      scroll="paper" // Enable scrolling for long content
    >
      <DialogTitle sx={{ bgcolor: 'primary.main', color: 'white' }}>
        {type === 'prompts' ? 'Prompt Details' : 'Subject Details'}
      </DialogTitle>
      <DialogContent dividers>
        {getDialogContent()}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} variant="contained" color="primary">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};