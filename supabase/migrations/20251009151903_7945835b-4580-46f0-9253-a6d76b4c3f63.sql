-- Drop the incorrect service role policy
DROP POLICY IF EXISTS "Service role can read all messages" ON public.contact_messages;

-- Create policy allowing admins to view all contact messages
CREATE POLICY "Admins can view all contact messages"
ON public.contact_messages
FOR SELECT
USING (public.has_role(auth.uid(), 'admin'::app_role));