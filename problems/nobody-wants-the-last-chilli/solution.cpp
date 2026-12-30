#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    while (q--) {
        int n;
        cin >> n;
        vector<int> bowls(n);
        for (int &bowl : bowls) cin >> bowl;
        if (*max_element(bowls.begin(), bowls.end()) == 1) {
            cout << (n % 2 ? 0 : n) << '\n';
            continue;
        }
        int all = accumulate(bowls.begin(), bowls.end(), 0, bit_xor<int>());
        cout << count_if(bowls.begin(), bowls.end(), [&](int bowl) { return (bowl ^ all) < bowl; }) << '\n';
    }
}
