          {/* Floating Action Button - View Reports (shown only on Daily Activities tab) */}
          {activeTab === 'Daily Activities' && (
              <motion.button
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  onClick={() => setIsReportsPageOpen(true)}
                  className="fixed bottom-24 right-6 z-40 bg-gradient-to-r from-[#F78200] to-[#FF9A33] text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:shadow-xl active:scale-95 transition-all group"
                  aria-label="View Reports"
              >
                  <FileText className="w-6 h-6 group-active:scale-90 transition-transform" />
                  
                  {/* Tooltip */}
                  <div className="absolute right-16 top-1/2 -translate-y-1/2 bg-[#4f4f4f] text-white text-sm font-['Roboto',sans-serif] px-3 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-md">
                      View Reports
                  </div>
              </motion.button>
          )}
