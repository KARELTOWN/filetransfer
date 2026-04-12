<template>
    <div class="container mt-5">
        <h2 class="mb-4 text-center">Gestion des fichiers</h2>

        <!-- Tabs -->
        <ul class="nav nav-tabs" id="fileTab" role="tablist">
            <li class="nav-item" role="presentation">
                <button class="nav-link active" id="upload-tab" data-bs-toggle="tab" data-bs-target="#upload"
                    type="button" role="tab">
                    Envoyer un fichier
                </button>
            </li>
            <!-- <li class="nav-item" role="presentation">
                <button class="nav-link" id="list-tab" data-bs-toggle="tab" data-bs-target="#list" type="button"
                    role="tab">
                    Transfers
                </button>
            </li> -->
        </ul>

        <div class="tab-content mt-3" id="fileTabContent">

            <!-- Upload Tab -->
            <div class="tab-pane fade show active" id="upload" role="tabpanel">
                <div class="card p-4">
                    <slot name="fileTransfer"></slot>
                </div>
            </div>

            <!-- File List Tab -->
            <!-- <div class="tab-pane fade" id="list" role="tabpanel">
                <div class="card p-4">
                    <h5>Liste des transferts</h5>
                    <slot name="transferList"></slot>
                </div>
            </div> -->

        </div>
    </div>
</template>