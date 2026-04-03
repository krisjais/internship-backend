import Internship from '../models/Internship.js';

// @desc    Get all internships
// @route   GET /api/internships
// @access  Public
const getInternships = async (req, res, next) => {
    try {
        console.log('Fetching all internships...');
        const internships = await Internship.find();
        res.status(200).json(internships);
    } catch (error) {
        next(error);
    }
};

// @desc    Get single internship
// @route   GET /api/internships/:id
// @access  Public
const getInternshipById = async (req, res, next) => {
    try {
        console.log(`Fetching internship with ID: ${req.params.id}`);
        const internship = await Internship.findById(req.params.id);

        if (!internship) {
            res.status(404);
            throw new Error('Internship not found');
        }

        res.status(200).json(internship);
    } catch (error) {
        next(error);
    }
};

// @desc    Add new internship
// @route   POST /api/internships
// @access  Public
const createInternship = async (req, res, next) => {
    try {
        console.log('Adding new internship:', req.body);
        const { company, role, status, dateApplied, deadline, url, notes } = req.body;

        if (!company || !role) {
            res.status(400);
            throw new Error('Please provide company and role');
        }

        const internship = await Internship.create({
            company,
            role,
            status,
            dateApplied,
            deadline,
            url,
            notes,
        });

        res.status(201).json(internship);
    } catch (error) {
        next(error);
    }
};

// @desc    Update internship
// @route   PUT /api/internships/:id
// @access  Public
const updateInternship = async (req, res, next) => {
    try {
        console.log(`Updating internship with ID: ${req.params.id}`);
        const internship = await Internship.findById(req.params.id);

        if (!internship) {
            res.status(404);
            throw new Error('Internship not found');
        }

        const updatedInternship = await Internship.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        res.status(200).json(updatedInternship);
    } catch (error) {
        next(error);
    }
};

// @desc    Delete internship
// @route   DELETE /api/internships/:id
// @access  Public
const deleteInternship = async (req, res, next) => {
    try {
        console.log(`Deleting internship with ID: ${req.params.id}`);
        const internship = await Internship.findById(req.params.id);

        if (!internship) {
            res.status(404);
            throw new Error('Internship not found');
        }

        await internship.deleteOne();
        res.status(200).json({ id: req.params.id, message: 'Internship removed' });
    } catch (error) {
        next(error);
    }
};

export {
    getInternships,
    getInternshipById,
    createInternship,
    updateInternship,
    deleteInternship,
};