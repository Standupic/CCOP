import { Dispatch, SetStateAction, useReducer, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

type ActiveTab = {
    activeTab: string | null;
    setActiveTab: (tabName: string) => undefined;
};

type ActiveModal = {
    activeModal: string | null;
    setActiveModal: (modalName: string) => undefined;
};

export function useActiveParams(): ActiveTab & ActiveModal {
    const [searchParams, setSearchParams] = useSearchParams();
    let [activeTab, setActiveTab] = useState(searchParams.get('activeTab'));

    let [activeModal, setActiveModal] = useState(searchParams.get('activeModal'));

    return {
        activeTab,
        setActiveTab: (tabName: string) => {
            setActiveTab(tabName);
            searchParams.set("activeTab", tabName)
            console.log(activeTab)
            setSearchParams(searchParams.toString())
        },
        activeModal,
        setActiveModal: (modalName: string) => {
            setActiveModal(modalName);
        },
    };
}
