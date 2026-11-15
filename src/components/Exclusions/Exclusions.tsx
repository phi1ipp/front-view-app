import React, { useState, useEffect } from 'react';
import { DeleteModal, ScreenLayout } from '../shared';
import { ExclusionTable } from './ExclusionTable';
import { ExclusionModal } from './ExclusionModal';
import { Exclusion } from '../../types/types';
import { API_ENDPOINTS } from '../../types/api';
import { downloadFromUrl } from '../../utils/downloadFile';

export const Exclusions: React.FC = () => {
  const [exclusions, setExclusions] = useState<Exclusion[]>([]);
  const [isExclusionModalOpen, setIsExclusionModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedExclusion, setSelectedExclusion] = useState<Exclusion | undefined>(undefined);
  const [selectedExclusionId, setSelectedExclusionId] = useState<string>('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    fetchExclusions();
  }, []);

  const fetchExclusions = async () => {
    try {
      const response = await fetch(API_ENDPOINTS.EXCLUSIONS);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setExclusions(data);
    } catch (error) {
      console.error('Error fetching Exclusions:', error);
    }
  };

  const handleCreateExclusion = () => {
    setSelectedExclusion(undefined);
    setIsExclusionModalOpen(true);
  };

  const handleExport = async () => {
    setIsExporting(true);
    try {
      await downloadFromUrl(API_ENDPOINTS.EXCLUSIONS_EXPORT, 'exclusions.xlsx');
    } catch (error) {
      console.error('Error exporting Exclusions:', error);
      setErrorMessage('Failed to export Exclusions.');
      setTimeout(() => setErrorMessage(''), 5000);
    } finally {
      setIsExporting(false);
    }
  };

  const handleEditExclusion = (exclusion: Exclusion) => {
    setSelectedExclusion(exclusion);
    setIsExclusionModalOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setSelectedExclusionId(id);
    setIsDeleteModalOpen(true);
  };

  const handleExclusionSubmit = async (exclusion: Exclusion) => {
    if (!exclusion || !exclusion.rule) {
      setErrorMessage('Exclusion rule is required.');
      setTimeout(() => setErrorMessage(''), 5000);
      return;
    }

    try {
      const method = selectedExclusion ? 'PUT' : 'POST';
      const url = selectedExclusion
        ? `${API_ENDPOINTS.EXCLUSIONS}/${exclusion.id}`
        : API_ENDPOINTS.EXCLUSIONS;

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(exclusion),
      });

      if (!response.ok) {
        setErrorMessage(`HTTP error! Status: ${response.status}`);
        setTimeout(() => setErrorMessage(''), 5000);
        return;
      }

      setSuccessMessage('Exclusion saved successfully!');
      setTimeout(() => setSuccessMessage(''), 5000);

      fetchExclusions();
      setIsExclusionModalOpen(false);
    } catch (error) {
      console.error('Error saving Exclusion:', error);
      setErrorMessage('Failed to save Exclusion.');
      setTimeout(() => setErrorMessage(''), 5000);
    }
  };

  const handleDeleteConfirm = async (id: string) => {
    try {
      const response = await fetch(`${API_ENDPOINTS.EXCLUSIONS}/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        setErrorMessage(`HTTP error! Status: ${response.status}`);
        setTimeout(() => setErrorMessage(''), 5000);
      }

      setSuccessMessage('Deleted Exclusion Successfully!');
      setTimeout(() => setSuccessMessage(''), 5000);
      fetchExclusions();
      setIsDeleteModalOpen(false);
    } catch (error) {
      console.error('Error deleting Exclusion:', error);
      setErrorMessage('Failed to delete Exclusion.');
      setTimeout(() => setErrorMessage(''), 5000);
    }
  };

  return (
    <ScreenLayout
      title="Exclusions"
      onCreate={handleCreateExclusion}
      onExport={handleExport}
      isExporting={isExporting}
      successMessage={successMessage}
      errorMessage={errorMessage}
    >
      <ExclusionTable
        exclusions={exclusions}
        onEdit={handleEditExclusion}
        onDelete={handleDeleteClick}
      />
      <ExclusionModal
        isOpen={isExclusionModalOpen}
        onClose={() => setIsExclusionModalOpen(false)}
        exclusion={selectedExclusion}
        onSubmit={handleExclusionSubmit}
      />
      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={() => handleDeleteConfirm(selectedExclusionId)}
      />
    </ScreenLayout>
  );
};
