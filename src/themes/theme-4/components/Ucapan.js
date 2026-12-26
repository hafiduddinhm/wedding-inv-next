// Cream paper card with the RSVP form on the night sky.
import {useCallback, useEffect, useState} from 'react';
import {
  Alert,
  AlertTitle,
  Button,
  CircularProgress,
  MenuItem,
  Slide,
  Snackbar,
  TextField,
} from '@mui/material';
import {LoadingButton} from '@mui/lab';
import {AccessTimeOutlined, SendRounded} from '@mui/icons-material';
import {motion} from 'framer-motion';
import axios from 'axios';
import styled from 'styled-components';

import {useCoupleData} from '@/context/CoupleDataContext';
import {timeAgo} from '@/utils/timeAgo';
import {
  Bab,
  Card,
  CardStack,
  StackPaper,
  StackSeal,
  StarMap,
  ChapterTitle,
  colors,
  BUTTON_RADIUS,
  italiana,
} from './ui';

const LIGHT = 'rgba(255, 255, 255, 0.55)';
const MAX_NAME = 20;
const EMPTY = {name: '', comment: '', status: ''};

const Section = styled.section`
  position: relative;
  padding: 165px 24px 0;
  text-align: center;
`;

const List = styled.div`
  max-height: 60vh;
  padding: 8px;
  overflow-y: auto;
  border-radius: 15px;
  background: rgba(11, 26, 46, 0.06);
`;

const Comment = styled(motion.article)`
  margin-bottom: 12px;
  padding: 14px 16px;
  border-radius: 10px;
  background: ${colors.card};
  box-shadow: 0 2px 2px rgba(0, 0, 0, 0.1);
  color: ${colors.dark};
  font-size: var(--fs-body);
  text-align: left;
  overflow-wrap: anywhere;

  &:last-child {
    margin-bottom: 0;
  }

  p {
    margin: 4px 0 0;
  }

  small {
    font-size: var(--fs-small);
    display: flex;
    align-items: center;
    gap: 5px;
    margin-top: 16px;
    font-weight: 300;
  }
`;

const fieldSx = {
  '& .MuiFilledInput-root, & .MuiFilledInput-root:hover, & .MuiFilledInput-root.Mui-focused':
    {backgroundColor: LIGHT, borderRadius: '8px'},
  '& .MuiInputLabel-root, & .MuiInputLabel-root.Mui-focused': {
    color: colors.dark,
    fontSize: 'var(--fs-body)',
  },
  '& .MuiInputBase-input': {
    fontSize: 'var(--fs-body)',
    textAlign: 'left',
  },
  '& .MuiFormHelperText-root': {color: colors.dark},
};

const buttonSx = {
  borderRadius: BUTTON_RADIUS,
  padding: '9px 18px',
  fontSize: 'var(--fs-body)',
  textTransform: 'none',
};

const Ucapan = () => {
  const {rsvpEndpoint} = useCoupleData();
  const [form, setForm] = useState(EMPTY);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState(null);
  const [isNoticeOpen, setIsNoticeOpen] = useState(false);

  const touched = Boolean(form.name || form.comment || form.status);

  const notify = (severity, title, message) => {
    setNotice({severity, title, message});
    setIsNoticeOpen(true);
  };

  const fetchComments = useCallback(async () => {
    try {
      const response = await axios.get(rsvpEndpoint);
      const list = response.data.data;
      setComments(Array.isArray(list) ? list : []);
    } catch (error) {
      notify('error', 'Yahh..', 'Daftar ucapan gagal diambil');
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [rsvpEndpoint]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleChange = ({target}) =>
    setForm((prev) => ({...prev, [target.name]: target.value}));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.status) {
      notify('error', 'Upss..', 'Kamu belum konfirmasi kehadiranmu');
      return;
    }

    const body = new FormData();
    body.append('name', form.name);
    body.append('status', form.status);
    body.append('comment', form.comment);

    setSending(true);
    try {
      await axios.post(rsvpEndpoint, body, {
        headers: {'Content-Type': 'application/json'},
      });
      setForm(EMPTY);
      notify('success', 'Berhasil', 'Ucapan berhasil dikirim!');
      await fetchComments();
    } catch (error) {
      notify('error', 'Sayang sekali', 'Ucapanmu gagal dikirim');
      console.error(error);
    } finally {
      setSending(false);
    }
  };

  return (
    <Section>
      <StarMap name="beforeWishes" style={{top: 18}} />
      <CardStack>
        <StackSeal>
          <Bab number={3} />
        </StackSeal>
        <StackPaper>
          <Card style={{padding: '52px 20px 56px'}}>
            <ChapterTitle>Doa &amp; Ucapan</ChapterTitle>
            <h2
              className={italiana.className}
              style={{
                margin: '0 0 4px',
                fontSize: 'var(--fs-title)',
                fontWeight: 400,
              }}
            >
              Tulis Aksaramu
            </h2>
            <p>Berikan ucapan &amp; doa restu</p>

            <form onSubmit={handleSubmit} style={{marginBottom: 40}}>
              <TextField
                label="Nama"
                name="name"
                value={form.name}
                onChange={handleChange}
                inputProps={{maxLength: MAX_NAME}}
                helperText={
                  touched ? `${form.name.length}/${MAX_NAME}` : ''
                }
                InputProps={{disableUnderline: true}}
                variant="filled"
                margin="normal"
                fullWidth
                required
                sx={fieldSx}
              />
              <TextField
                label="Berikan ucapanmu"
                name="comment"
                value={form.comment}
                onChange={handleChange}
                InputProps={{disableUnderline: true}}
                variant="filled"
                rows={4}
                multiline
                fullWidth
                required
                sx={fieldSx}
              />
              <TextField
                label="Konfirmasi kehadiran"
                name="status"
                value={form.status}
                onChange={handleChange}
                InputProps={{disableUnderline: true}}
                variant="filled"
                margin="normal"
                select
                fullWidth
                sx={fieldSx}
              >
                <MenuItem value="true">Hadir</MenuItem>
                <MenuItem value="false">Berhalangan</MenuItem>
              </TextField>

              <LoadingButton
                type="submit"
                variant="contained"
                disabled={!touched}
                loading={sending}
                fullWidth
                disableRipple
                sx={{
                  ...buttonSx,
                  marginTop: '15px',
                  backgroundColor: colors.dark,
                  color: '#fff',
                  '&:hover': {
                    backgroundColor: colors.dark,
                    opacity: 0.85,
                  },
                  '&.Mui-disabled': {
                    backgroundColor: '#8a8a8a',
                    color: '#d6d6d6',
                  },
                }}
              >
                <span>Kirim</span>
                <SendRounded
                  sx={{width: '0.9rem', marginLeft: '7px'}}
                />
              </LoadingButton>
              {touched && (
                <Button
                  variant="outlined"
                  onClick={() => setForm(EMPTY)}
                  fullWidth
                  disableRipple
                  sx={{
                    ...buttonSx,
                    marginTop: '12px',
                    borderColor: colors.dark,
                    color: colors.dark,
                    '&:hover': {borderColor: colors.dark},
                  }}
                >
                  Batal
                </Button>
              )}
            </form>

            <List>
              {loading && (
                <CircularProgress sx={{color: colors.dark}} />
              )}
              {!loading && comments.length === 0 && (
                <i>Belum ada ucapan</i>
              )}
              {comments.map((item) => (
                <Comment
                  key={item._id}
                  initial={{opacity: 0, y: 60}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true}}
                  transition={{
                    type: 'spring',
                    bounce: 0.2,
                    duration: 1,
                  }}
                >
                  <b>
                    {item.name} -{' '}
                    {String(item.status) === 'true'
                      ? 'Hadir'
                      : 'Tidak Hadir'}
                  </b>
                  <p>{item.comment}</p>
                  <small>
                    <AccessTimeOutlined
                      sx={{fontSize: 'var(--fs-body)'}}
                    />
                    {timeAgo(item.timestamp)}
                  </small>
                </Comment>
              ))}
            </List>
          </Card>
        </StackPaper>
      </CardStack>

      <Snackbar
        open={isNoticeOpen}
        autoHideDuration={3000}
        onClose={(event, reason) => {
          if (reason !== 'clickaway') setIsNoticeOpen(false);
        }}
        TransitionComponent={Slide}
        anchorOrigin={{vertical: 'top', horizontal: 'center'}}
      >
        <Alert
          severity={notice?.severity || 'info'}
          variant="filled"
          onClose={() => setIsNoticeOpen(false)}
        >
          <AlertTitle>{notice?.title}</AlertTitle>
          {notice?.message}
        </Alert>
      </Snackbar>
    </Section>
  );
};

export default Ucapan;
