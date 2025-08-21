/* eslint-disable @typescript-eslint/no-explicit-any */
import DashboardLayout from "../components/layouts/DashboardLayout";
import { Badge, Flex, Tabs, Text, TextField } from "@radix-ui/themes";
import { durationOptions, transactionTabs } from "../utils/data";
import { ChevronRightIcon, MagnifyingGlassIcon } from "@radix-ui/react-icons";
import Modal from "../components/ui/Modal";
import { TransactionDetails } from "../components/modals/TransactionDetails";
import { useState } from "react";
import Breadcrumb from "../components/ui/BreadCrumb";
import { IoWalletOutline } from "react-icons/io5";
import { BackgroundHeader } from "../components/ui/BackgroundHeader";
import { useSelector } from "react-redux";
import { RootState } from "../lib/store";
import { DoctorWalletHeader } from "../components/ui/DoctorWalletHeader";
import Table from "../components/ui/Table";
import { createColumnHelper, PaginationState } from "@tanstack/react-table";
import CustomSelect from "../components/ui/CustomSelect";
import { useForm } from "react-hook-form";
import { ConfirmPaymentReversal } from "../components/modals/ConfirmPaymentReversal";
import { ReversalForm } from "../components/modals/ReversalForm";
import { useGetData } from "../lib/apiCalls";
import { Loader } from "../components/ui/Loader";
import { format } from "date-fns";
import { capitalize } from "../utils/util";

const Transactions = () => {
  const { control } = useForm();
  const { userType, userObject } = useSelector(
    (state: RootState) => state.auth
  );

  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [modal, setModal] = useState(false);
  const [reversalForm, setReversalForm] = useState(false);
  const [confirmReversal, setConfirmReversal] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState("");
  const [activeTab, setActiveTab] = useState("");

  const { data: transactionsData, isLoading: transactionsDataIsLoading } =
    useGetData({
      url: `payment/api/transactions?page=${pagination.pageIndex}&size=${pagination.pageSize}&email=${userObject?.email}}&status=${activeTab}`,
      // url: `payment/api/transactions?page=${pagination.pageIndex}&size=${pagination.pageSize}&publicId=${publicId}&status=${activeTab}`,
      queryKey: ["GetAllTransactions", JSON.stringify(pagination), activeTab],
    });

  const toggleModal = () => {
    setModal(!modal);
  };

  const toggleConfirmReversalForm = () => {
    toggleModal();
    setConfirmReversal(!confirmReversal);
  };

  const toggleReversalForm = () => {
    setModal(false);
    setConfirmReversal(false);
    setReversalForm(!reversalForm);
  };

  const columnHelper = createColumnHelper<any>();
  const columns = [
    columnHelper.accessor("narration", {
      header: "Description",
      cell: (info) => {
        return (
          <Text
            weight="regular"
            as="p"
            size="2"
            className="text-gray12 whitespace-nowrap sm:col-span-1"
          >
            {info.getValue()}
          </Text>
        );
      },
    }),

    columnHelper.accessor("amount", {
      header: "Amount",
      cell: (info) => {
        return (
          <Text
            as="p"
            size="2"
            className="text-gray12 font-medium sm:col-span-1"
          >
            {info.getValue()}
          </Text>
        );
      },
    }),

    columnHelper.accessor("currency", {
      header: "Amount",
      cell: (info) => {
        return (
          <Text
            as="p"
            size="2"
            className="text-gray12 font-medium sm:col-span-1"
          >
            {info.getValue()}
          </Text>
        );
      },
    }),

    columnHelper.accessor("status", {
      header: "Status",
      cell: (info) => {
        const status = info.getValue();
        return (
          <Badge
            size="2"
            className={`w-fit ${
              status === "USED"
                ? "bg-amber_3 text-amber_11"
                : "bg-[#00970016] text-[#006514D5]"
            } sm:col-span-1 hidden md:block`}
          >
            {capitalize(status)}
          </Badge>
        );
      },
    }),

    columnHelper.accessor("datePaid", {
      header: "Date",
      cell: (info) => {
        const transactionID = info.row.original?.transactionReference;
        return (
          <Flex align="center" className="sm:col-span-1">
            <Text
              as="p"
              weight="regular"
              size="2"
              className="text-gray11 whitespace-nowrap"
            >
              {format(info.getValue(), "MMMM dd, yyyy")}
            </Text>
            <ChevronRightIcon
              className="w-6 h-6 cursor-pointer"
              onClick={() => {
                setSelectedTransaction(transactionID);
                toggleModal();
              }}
            />
          </Flex>
        );
      },
    }),
  ];

  return (
    <>
      {transactionsDataIsLoading ? (
        <Loader />
      ) : (
        <DashboardLayout ifHeader={false}>
          {userType === "patient" ? (
            <BackgroundHeader>
              <Breadcrumb Icon={IoWalletOutline} route="Transactions" />
              <Text
                size="7"
                as="p"
                className="pt-6 text-tokens_colors_text font-semibold"
              >
                Recent Transactions
              </Text>
            </BackgroundHeader>
          ) : (
            <DoctorWalletHeader />
          )}

          <main className="mt-8 flex flex-col">
            <Flex
              justify="between"
              className="md:w-[900px] mx-auto mt-6 flex-col md:flex-row"
            >
              {/* Tabs Root */}
              <Tabs.Root
                className="w-full"
                defaultValue=""
                value={activeTab}
                onValueChange={setActiveTab}
              >
                {/* Tabs List */}
                <Flex
                  className="flex-col md:flex-row md:items-center md:justify-between md:w-1/2 mb-4 md:mb-0"
                  style={{
                    width: "100%",
                  }}
                >
                  <Tabs.List className="mb-2 md:mb-0">
                    {transactionTabs.map((tab) => (
                      <Tabs.Trigger key={tab.value} value={tab.value}>
                        {tab.label}
                      </Tabs.Trigger>
                    ))}
                  </Tabs.List>

                  {/* Search Bar */}
                  <div className="flex">
                    <TextField.Root
                      size="3"
                      className="bg-accent_alpha_3 font-normal w-full md:w-[300px]"
                      placeholder="Search"
                    >
                      <TextField.Slot>
                        <MagnifyingGlassIcon height="16" width="16" />
                      </TextField.Slot>
                    </TextField.Root>

                    <div className="ml-3 w-1/2">
                      <CustomSelect
                        control={control}
                        name="weight"
                        options={durationOptions}
                        placeholder=""
                        rules={{ required: "Required" }}
                      />
                    </div>
                  </div>
                </Flex>

                {/* Tabs Content */}

                {transactionTabs.map((item) => (
                  <Tabs.Content
                    className="w-full mt-4"
                    value={item.value}
                    key={item.value}
                  >
                    <Table
                      // emptyState={userType === "patient" ? <EmptyAppointment /> : undefined}
                      // emptyState={<EmptyAppointment />}
                      data={transactionsData?.data?.content}
                      columns={columns}
                      isLoading={transactionsDataIsLoading}
                      rowCount={transactionsData?.data?.totalElements}
                      pagination={pagination}
                      setPagination={setPagination}
                    />
                  </Tabs.Content>
                ))}
              </Tabs.Root>
            </Flex>
          </main>

          <Modal show={modal} toggleModal={toggleModal}>
            <div className="p-4">
              <TransactionDetails
                toggleModal={toggleModal}
                toggleConfirmReversal={toggleConfirmReversalForm}
                selectedTransaction={selectedTransaction}
              />
            </div>
          </Modal>

          <Modal show={confirmReversal} toggleModal={toggleConfirmReversalForm}>
            <div className="p-4">
              <ConfirmPaymentReversal
                toggleModal={toggleConfirmReversalForm}
                toggleReversalForm={toggleReversalForm}
              />
            </div>
          </Modal>

          <Modal show={reversalForm} toggleModal={toggleReversalForm}>
            <div className="p-4">
              <ReversalForm toggleModal={toggleReversalForm} />
            </div>
          </Modal>
        </DashboardLayout>
      )}
    </>
  );
};

export default Transactions;
