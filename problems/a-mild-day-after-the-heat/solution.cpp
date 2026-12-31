#include <bits/stdc++.h>
using namespace std;

bool hasMildDay(const vector<int> &book) {
    vector<int> waiting;
    int mild = INT_MIN;
    for (size_t i = book.size(); i-- > 0;) {
        if (book[i] < mild) return true;
        while (!waiting.empty() && waiting.back() < book[i]) {
            mild = waiting.back();
            waiting.pop_back();
        }
        waiting.push_back(book[i]);
    }
    return false;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<int> book(n);
        for (int &degrees : book) cin >> degrees;
        cout << (hasMildDay(book) ? "yes" : "no") << '\n';
    }
}
