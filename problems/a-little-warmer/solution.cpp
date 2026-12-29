#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, k;
    cin >> n >> k;
    const int block = 512, top = 200'001;
    vector<int> best(top), most(top / block + 1);
    int answer = 0;
    while (n--) {
        int degrees, baths = 0;
        cin >> degrees;
        int at = max(0, degrees - k);
        while (at < degrees) {
            if (at % block == 0 && at + block <= degrees) {
                baths = max(baths, most[at / block]);
                at += block;
            } else {
                baths = max(baths, best[at++]);
            }
        }
        best[degrees] = ++baths;
        most[degrees / block] = max(most[degrees / block], baths);
        answer = max(answer, baths);
    }
    cout << answer << '\n';
}
