-- Fix search_path for existing functions to be immutable
-- This addresses the security warning: 0011_function_search_path_mutable

-- The has_role function already has SET search_path = public, so it's secure
-- The handle_new_user function already has SET search_path = public, so it's secure

-- Verify all functions have fixed search_path
-- Re-create functions with explicit search_path if needed (already done in previous migration)

-- No additional changes needed for search_path as our functions already have it set correctly