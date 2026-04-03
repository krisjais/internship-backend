import express from 'express';
const router = express.Router();
import {
    getInternships,
    getInternshipById,
    createInternship,
    updateInternship,
    deleteInternship,
} from '../controllers/internshipController.js';

router.route('/')
    .get(getInternships)
    .post(createInternship);

router.route('/:id')
    .get(getInternshipById)
    .put(updateInternship)
    .delete(deleteInternship);

export default router;