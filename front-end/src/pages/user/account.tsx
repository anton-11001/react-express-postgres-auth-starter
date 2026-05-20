import { z as zod } from 'zod';
import { useForm } from 'react-hook-form';
import { Helmet } from 'react-helmet-async';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState, useEffect, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Divider from '@mui/material/Divider';
import Snackbar from '@mui/material/Snackbar';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import DialogTitle from '@mui/material/DialogTitle';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';

import { paths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { CONFIG } from 'src/config-global';
import { DashboardContent } from 'src/layouts/dashboard';

import { Form, Field } from 'src/components/hook-form';

import { getErrorMessage } from 'src/sections/auth/utils';

import { useAuthContext } from 'src/auth/hooks';
import { deleteMe, updateMe } from 'src/auth/context';

// ----------------------------------------------------------------------

const AccountSchema = zod.object({
  email: zod
    .string()
    .min(1, { message: 'Email is required!' })
    .email({ message: 'Email must be a valid email address!' }),
  firstName: zod
    .string()
    .min(1, { message: 'First name is required!' })
    .max(64, { message: 'First name must be at most 64 characters!' }),
  lastName: zod
    .string()
    .min(1, { message: 'Last name is required!' })
    .max(64, { message: 'Last name must be at most 64 characters!' }),
});

type AccountSchemaType = zod.infer<typeof AccountSchema>;

const metadata = { title: `Account page | Dashboard - ${CONFIG.site.name}` };

export default function Page() {
  const router = useRouter();

  const { user, checkUserSession } = useAuthContext();

  const [errorMsg, setErrorMsg] = useState('');

  const [successSnackbarOpen, setSuccessSnackbarOpen] = useState(false);

  const [deleteErrorMsg, setDeleteErrorMsg] = useState('');

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [isDeleting, setIsDeleting] = useState(false);

  const methods = useForm<AccountSchemaType>({
    resolver: zodResolver(AccountSchema),
    defaultValues: {
      email: user?.email ?? '',
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
    },
  });

  const {
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = methods;

  useEffect(() => {
    reset({
      email: user?.email ?? '',
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
    });
  }, [reset, user?.email, user?.firstName, user?.lastName]);

  const handleOpenDeleteDialog = useCallback(() => {
    setDeleteErrorMsg('');
    setDeleteDialogOpen(true);
  }, []);

  const handleCloseDeleteDialog = useCallback(() => {
    setDeleteDialogOpen(false);
  }, []);

  const handleCloseSuccessSnackbar = useCallback(() => {
    setSuccessSnackbarOpen(false);
  }, []);

  const handleUpdateProfile = handleSubmit(async (formValues) => {
    try {
      setErrorMsg('');

      await updateMe({
        email: formValues.email,
        firstName: formValues.firstName.trim(),
        lastName: formValues.lastName.trim(),
      });

      await checkUserSession?.();

      setSuccessSnackbarOpen(true);
    } catch (error) {
      console.error(error);
      setErrorMsg(getErrorMessage(error));
    }
  });

  const handleDeleteAccount = useCallback(async () => {
    try {
      setIsDeleting(true);
      setDeleteErrorMsg('');

      await deleteMe();
      await checkUserSession?.();

      handleCloseDeleteDialog();
      router.push(paths.auth.jwt.signIn);
    } catch (error) {
      console.error(error);
      setDeleteErrorMsg(getErrorMessage(error));
    } finally {
      setIsDeleting(false);
    }
  }, [checkUserSession, handleCloseDeleteDialog, router]);

  return (
    <>
      <Helmet>
        <title> {metadata.title}</title>
      </Helmet>

      <DashboardContent maxWidth="md">
        <Stack spacing={3}>
          <Box>
            <Typography variant="h4">Account</Typography>

            <Typography variant="body2" sx={{ mt: 1, color: 'text.secondary' }}>
              Manage your profile details and account access.
            </Typography>
          </Box>

          <Card sx={{ p: 3 }}>
            <Form methods={methods} onSubmit={handleUpdateProfile}>
              <Stack spacing={3}>
                <Box>
                  <Typography variant="h6">Profile</Typography>

                  <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
                    Keep your account identity up to date.
                  </Typography>
                </Box>

                {!!errorMsg && <Alert severity="error">{errorMsg}</Alert>}

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Field.Text name="firstName" label="First name" InputLabelProps={{ shrink: true }} />

                  <Field.Text name="lastName" label="Last name" InputLabelProps={{ shrink: true }} />
                </Stack>

                <Field.Text name="email" label="Email address" InputLabelProps={{ shrink: true }} />

                <LoadingButton
                  color="inherit"
                  type="submit"
                  variant="contained"
                  loading={isSubmitting}
                  loadingIndicator="Saving..."
                  sx={{ alignSelf: 'flex-start' }}
                >
                  Save changes
                </LoadingButton>
              </Stack>
            </Form>
          </Card>

          <Card sx={{ p: 3 }}>
            <Stack spacing={2}>
              <Box>
                <Typography variant="h6">Delete account</Typography>

                <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
                  Permanently remove your account and sign out.
                </Typography>
              </Box>

              <Divider />

              <Button
                color="error"
                variant="outlined"
                onClick={handleOpenDeleteDialog}
                sx={{ alignSelf: 'flex-start' }}
              >
                Delete account
              </Button>
            </Stack>
          </Card>
        </Stack>
      </DashboardContent>

      <Dialog open={deleteDialogOpen} onClose={handleCloseDeleteDialog} fullWidth maxWidth="xs">
        <DialogTitle>Delete account</DialogTitle>

        <DialogContent>
          <Stack spacing={2} sx={{ pt: 1 }}>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              This permanently removes your account and signs you out.
            </Typography>

            {!!deleteErrorMsg && <Alert severity="error">{deleteErrorMsg}</Alert>}
          </Stack>
        </DialogContent>

        <DialogActions>
          <Button color="inherit" onClick={handleCloseDeleteDialog}>
            Cancel
          </Button>

          <LoadingButton color="error" loading={isDeleting} onClick={handleDeleteAccount}>
            Delete
          </LoadingButton>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={successSnackbarOpen}
        autoHideDuration={3000}
        onClose={handleCloseSuccessSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" variant="filled" onClose={handleCloseSuccessSnackbar}>
          Profile updated
        </Alert>
      </Snackbar>
    </>
  );
}
