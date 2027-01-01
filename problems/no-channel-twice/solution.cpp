#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    array<int, 30> last{};
    int start = 0, longest = 0;
    for (int i = 1; i <= n; i++) {
        int radio;
        cin >> radio;
        for (size_t channel = 0; channel < last.size(); channel++) {
            if (radio >> channel & 1) {
                start = max(start, last[channel]);
                last[channel] = i;
            }
        }
        longest = max(longest, i - start);
    }
    cout << longest << '\n';
}
