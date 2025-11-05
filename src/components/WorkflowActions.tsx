import { useState } from 'react'
import {
  Card,
  CardTitle,
  CardBody,
  Button,
  Flex,
  FlexItem,
  Modal,
  ModalVariant,
  TextArea,
  Alert,
} from '@patternfly/react-core'
import { CheckCircleIcon, TimesCircleIcon, EditIcon } from '@patternfly/react-icons'
import type { RFEWorkflow } from '@/types'

type WorkflowActionsProps = {
  rfe: RFEWorkflow
}

export default function WorkflowActions({ rfe }: WorkflowActionsProps) {
  const [isApproveModalOpen, setIsApproveModalOpen] = useState(false)
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false)
  const [isRefineModalOpen, setIsRefineModalOpen] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [showSuccess, setShowSuccess] = useState(false)

  const handleApprove = () => {
    setIsApproveModalOpen(false)
    setShowSuccess(true)
    // In real app, this would call the GraphQL mutation
    console.log('Approved RFE:', rfe.name)
  }

  const handleReject = () => {
    setIsRejectModalOpen(false)
    setShowSuccess(true)
    // In real app, this would call the GraphQL mutation
    console.log('Rejected RFE:', rfe.name, 'Reason:', feedback)
  }

  const handleRefine = () => {
    setIsRefineModalOpen(false)
    setShowSuccess(true)
    // In real app, this would call the GraphQL mutation
    console.log('Requested refinement for RFE:', rfe.name, 'Feedback:', feedback)
  }

  return (
    <>
      {showSuccess && (
        <Alert
          variant="success"
          isInline
          title="Action completed successfully"
          style={{ marginBottom: '24px' }}
        />
      )}

      <Card>
        <CardTitle>Review & Decide</CardTitle>
        <CardBody>
          <p style={{ marginBottom: '16px', color: '#6a6e73' }}>
            The agent council has completed their analysis. Review the outputs above and decide how to proceed.
          </p>

          <Flex spaceItems={{ default: 'spaceItemsSm' }}>
            <FlexItem>
              <Button
                variant="primary"
                icon={<CheckCircleIcon />}
                onClick={() => setIsApproveModalOpen(true)}
              >
                Approve RFE
              </Button>
            </FlexItem>
            <FlexItem>
              <Button
                variant="secondary"
                icon={<EditIcon />}
                onClick={() => setIsRefineModalOpen(true)}
              >
                Request Changes
              </Button>
            </FlexItem>
            <FlexItem>
              <Button
                variant="danger"
                icon={<TimesCircleIcon />}
                onClick={() => setIsRejectModalOpen(true)}
              >
                Reject RFE
              </Button>
            </FlexItem>
          </Flex>
        </CardBody>
      </Card>

      {/* Approve Modal */}
      <Modal
        variant={ModalVariant.small}
        title="Approve RFE"
        isOpen={isApproveModalOpen}
        onClose={() => setIsApproveModalOpen(false)}
        actions={[
          <Button key="confirm" variant="primary" onClick={handleApprove}>
            Confirm Approval
          </Button>,
          <Button key="cancel" variant="link" onClick={() => setIsApproveModalOpen(false)}>
            Cancel
          </Button>,
        ]}
      >
        <p>
          Are you sure you want to approve this RFE? This will mark it as ready for implementation.
        </p>
      </Modal>

      {/* Reject Modal */}
      <Modal
        variant={ModalVariant.small}
        title="Reject RFE"
        isOpen={isRejectModalOpen}
        onClose={() => setIsRejectModalOpen(false)}
        actions={[
          <Button key="confirm" variant="danger" onClick={handleReject}>
            Confirm Rejection
          </Button>,
          <Button key="cancel" variant="link" onClick={() => setIsRejectModalOpen(false)}>
            Cancel
          </Button>,
        ]}
      >
        <p style={{ marginBottom: '16px' }}>
          Please provide a reason for rejecting this RFE:
        </p>
        <TextArea
          value={feedback}
          onChange={(_, value) => setFeedback(value)}
          placeholder="Explain why this RFE is being rejected..."
          rows={4}
        />
      </Modal>

      {/* Refine Modal */}
      <Modal
        variant={ModalVariant.medium}
        title="Request Changes"
        isOpen={isRefineModalOpen}
        onClose={() => setIsRefineModalOpen(false)}
        actions={[
          <Button key="confirm" variant="primary" onClick={handleRefine}>
            Send Feedback to Agents
          </Button>,
          <Button key="cancel" variant="link" onClick={() => setIsRefineModalOpen(false)}>
            Cancel
          </Button>,
        ]}
      >
        <p style={{ marginBottom: '16px' }}>
          Provide feedback to the agent council. They will refine their analysis based on your input.
        </p>
        <TextArea
          value={feedback}
          onChange={(_, value) => setFeedback(value)}
          placeholder="What aspects need refinement? What additional considerations should the agents address?"
          rows={6}
        />
      </Modal>
    </>
  )
}
